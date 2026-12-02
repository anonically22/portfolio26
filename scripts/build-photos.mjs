#!/usr/bin/env node

/**
 * build-photos.mjs — processes source photographs from photography/ into WebP
 * thumbnails and full-size gallery assets in public/gallery/, strips all EXIF
 * and GPS metadata from outputs, and writes src/generated/photos.json.
 */

import sharp from 'sharp';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(import.meta.url), '../..');
const PHOTO_DIR = join(ROOT, 'photography');
const INDEX_FILE = join(PHOTO_DIR, 'index.json');
const GALLERY_DIR = join(ROOT, 'public', 'gallery');
const THUMB_DIR = join(GALLERY_DIR, 'thumb');
const FULL_DIR = join(GALLERY_DIR, 'full');
const GENERATED_DIR = join(ROOT, 'src', 'generated');
const OUTPUT_JSON = join(GENERATED_DIR, 'photos.json');

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff']);

/**
 * Minimal TIFF/EXIF reader for fNumber, shutter (ExposureTime), and ISO.
 */
function parseExifBuffer(buf) {
  if (!buf || buf.length < 14) return null;
  // Sharp's meta.exif may start with "Exif\0\0" or directly at TIFF header ("II"/"MM")
  let offset = 0;
  if (buf.slice(0, 4).toString('ascii') === 'Exif') {
    offset = 6;
  }
  if (offset + 8 > buf.length) return null;

  const endian = buf.slice(offset, offset + 2).toString('ascii');
  if (endian !== 'II' && endian !== 'MM') return null;
  const le = endian === 'II';

  const u16 = (pos) => (pos + 2 <= buf.length ? (le ? buf.readUInt16LE(pos) : buf.readUInt16BE(pos)) : 0);
  const u32 = (pos) => (pos + 4 <= buf.length ? (le ? buf.readUInt32LE(pos) : buf.readUInt32BE(pos)) : 0);

  if (u16(offset + 2) !== 42) return null;
  const ifd0Offset = offset + u32(offset + 4);

  const readIfd = (ifdPos) => {
    const map = new Map();
    if (ifdPos < offset || ifdPos + 2 > buf.length) return map;
    const count = u16(ifdPos);
    for (let i = 0; i < count; i++) {
      const entry = ifdPos + 2 + i * 12;
      if (entry + 12 > buf.length) break;
      const tag = u16(entry);
      const type = u16(entry + 2);
      const num = u32(entry + 4);
      const valPtr = entry + 8;
      map.set(tag, { type, num, valPtr });
    }
    return map;
  };

  const readRational = (entry) => {
    if (!entry) return null;
    const ptr = offset + u32(entry.valPtr);
    if (ptr + 8 > buf.length) return null;
    const n = u32(ptr);
    const d = u32(ptr + 4);
    return d ? n / d : null;
  };

  const readShort = (entry) => {
    if (!entry) return null;
    return u16(entry.valPtr);
  };

  const ifd0 = readIfd(ifd0Offset);
  const exifPtrEntry = ifd0.get(0x8769);
  if (!exifPtrEntry) return null;

  const exifIfd = readIfd(offset + u32(exifPtrEntry.valPtr));
  const fNumRaw = readRational(exifIfd.get(0x829d));
  const expRaw = readRational(exifIfd.get(0x829a));
  const isoRaw = readShort(exifIfd.get(0x8827));

  const result = {};
  if (fNumRaw && fNumRaw > 0) {
    result.fNumber = `f/${Number(fNumRaw.toFixed(1))}`;
  }
  if (expRaw && expRaw > 0) {
    result.shutter = expRaw >= 1 ? `${Number(expRaw.toFixed(1))}s` : `1/${Math.round(1 / expRaw)}`;
  }
  if (isoRaw && isoRaw > 0) {
    result.iso = `ISO ${isoRaw}`;
  }
  return Object.keys(result).length ? result : null;
}

function kebabToTitle(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function assignUniqueValue(filename, usedValues) {
  let candidate = (hashString(filename) % 99) + 1;
  for (let step = 0; step < 99; step++) {
    if (!usedValues.has(candidate)) {
      usedValues.add(candidate);
      return candidate;
    }
    candidate = (candidate % 99) + 1;
  }
  return candidate;
}

function computeOrientation(width, height) {
  if (!width || !height) return 'square';
  const ratio = width / height;
  if (ratio > 1.15) return 'wide';
  if (ratio < 0.87) return 'tall';
  return 'square';
}

async function main() {
  mkdirSync(PHOTO_DIR, { recursive: true });
  rmSync(THUMB_DIR, { recursive: true, force: true });
  rmSync(FULL_DIR, { recursive: true, force: true });
  mkdirSync(THUMB_DIR, { recursive: true });
  mkdirSync(FULL_DIR, { recursive: true });
  mkdirSync(GENERATED_DIR, { recursive: true });

  let indexData = { featuredLimit: 8, photos: [] };
  if (existsSync(INDEX_FILE)) {
    indexData = JSON.parse(readFileSync(INDEX_FILE, 'utf-8'));
  }

  const featuredLimit = Number(indexData.featuredLimit) || 8;
  const indexMap = new Map();
  const usedValues = new Set();

  for (const entry of indexData.photos || []) {
    if (entry?.file) {
      indexMap.set(entry.file, entry);
      if (entry.value != null) usedValues.add(Number(entry.value));
    }
  }

  const files = readdirSync(PHOTO_DIR, { withFileTypes: true })
    .filter((d) => d.isFile() && IMAGE_EXTS.has(extname(d.name).toLowerCase()))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  const photos = [];

  for (const file of files) {
    const srcPath = join(PHOTO_DIR, file);
    const stem = basename(file, extname(file));
    const slug = stem.toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
    const metaEntry = indexMap.get(file) || {};

    const rawBuf = readFileSync(srcPath);
    const rawImage = sharp(rawBuf);
    const rawMeta = await rawImage.metadata();
    const exif = parseExifBuffer(rawMeta.exif);

    // Auto-orient and strip ALL metadata (including GPS) by omitting keepMetadata/withMetadata
    const oriented = sharp(rawBuf).rotate();

    const thumbName = `${slug}.webp`;
    const fullName = `${slug}.webp`;

    const thumbInfo = await oriented
      .clone()
      .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(join(THUMB_DIR, thumbName));

    const fullInfo = await oriented
      .clone()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(join(FULL_DIR, fullName));

    const width = fullInfo.width || thumbInfo.width;
    const height = fullInfo.height || thumbInfo.height;
    const orientation = computeOrientation(width, height);

    const place = metaEntry.place || kebabToTitle(stem);
    const featured = Boolean(metaEntry.featured);
    const value =
      metaEntry.value != null ? Number(metaEntry.value) : assignUniqueValue(file, usedValues);

    photos.push({
      id: slug,
      file,
      place,
      year: metaEntry.year ?? null,
      alt: metaEntry.alt || `Photograph from ${place}.`,
      featured,
      order: metaEntry.order ?? 999,
      value,
      denomination: String(value).padStart(2, '0'),
      width,
      height,
      orientation,
      thumb: `/gallery/thumb/${thumbName}`,
      full: `/gallery/full/${fullName}`,
      exif,
    });
  }

  photos.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.order !== b.order) return a.order - b.order;
    return a.file.localeCompare(b.file);
  });

  const featuredCount = photos.filter((p) => p.featured).length;
  if (featuredCount !== featuredLimit) {
    console.warn(
      `[build-photos] Warning: featured photos count (${featuredCount}) does not equal featuredLimit (${featuredLimit}).`,
    );
  }

  const manifest = {
    featuredLimit,
    totalCount: photos.length,
    photos,
  };

  writeFileSync(OUTPUT_JSON, JSON.stringify(manifest, null, 2) + '\n', 'utf-8');
  console.log(
    `[build-photos] Processed ${photos.length} photos (${featuredCount} featured) -> src/generated/photos.json`,
  );
}

main().catch((err) => {
  console.error('[build-photos] Failed:', err);
  process.exit(1);
});
