import projectsIndex from '../data/projects.json';

/**
 * contentLoader — reads projects directly from projects.json.
 *
 * All project data (description, gallery, links, tools, role) lives in
 * src/data/projects.json. No separate per-project content files needed.
 * Adding a project = adding one object to projects.json.
 */

/**
 * Returns all projects.
 */
export function getAllProjects() {
  return projectsIndex;
}

/**
 * Returns a single project by slug, or null if not found.
 * @param {string} slug
 */
export function getProjectBySlug(slug) {
  return projectsIndex.find((p) => p.slug === slug) ?? null;
}

/**
 * Returns only featured projects.
 */
export function getFeaturedProjects() {
  return projectsIndex.filter((p) => p.featured);
}
