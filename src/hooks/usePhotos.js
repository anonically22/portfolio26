import { useMemo } from 'react';

/**
 * Custom hook to auto-detect and categorize photography assets from public/photos subfolders.
 * Scalable for 10+, 50+, 100+ images without code changes.
 */
export function usePhotos(categoryFilter = null) {
  const photoModules = import.meta.glob('/public/photos/**/*.{jpg,jpeg,png,webp,avif,svg}', {
    eager: true,
    query: '?url',
    import: 'default',
  });

  const photos = useMemo(() => {
    const list = [];
    Object.keys(photoModules).forEach((path) => {
      // e.g. /public/photos/street/photo1.jpg -> category: street, filename: photo1.jpg
      const parts = path.split('/');
      const filename = parts[parts.length - 1];
      const category = parts[parts.length - 2];
      const publicSrc = path.replace('/public', '');

      list.push({
        id: `${category}-${filename}`,
        src: publicSrc,
        filename,
        category,
      });
    });
    return list;
  }, [photoModules]);

  const filteredPhotos = useMemo(() => {
    if (!categoryFilter || categoryFilter === 'all') return photos;
    return photos.filter((p) => p.category === categoryFilter);
  }, [photos, categoryFilter]);

  const categories = useMemo(() => {
    const set = new Set(photos.map((p) => p.category));
    return Array.from(set);
  }, [photos]);

  return {
    photos: filteredPhotos,
    allPhotos: photos,
    categories,
    count: filteredPhotos.length,
  };
}
