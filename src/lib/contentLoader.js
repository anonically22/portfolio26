import projectsIndex from '../data/projects.json';

// Dynamically import all project content files using Vite's glob import
const projectContentFiles = import.meta.glob('../content/projects/*.json', { eager: true });

/**
 * Retrieves the full list of projects merged with index metadata.
 */
export function getAllProjects() {
  return projectsIndex.map((indexItem) => {
    const matchedPath = Object.keys(projectContentFiles).find((path) =>
      path.endsWith(indexItem.content)
    );
    const content = matchedPath ? projectContentFiles[matchedPath].default || projectContentFiles[matchedPath] : {};
    return {
      ...indexItem,
      ...content,
    };
  });
}

/**
 * Retrieves a single project merged data by its slug.
 * @param {string} slug 
 */
export function getProjectBySlug(slug) {
  const indexItem = projectsIndex.find((p) => p.slug === slug);
  if (!indexItem) return null;

  const matchedPath = Object.keys(projectContentFiles).find((path) =>
    path.endsWith(indexItem.content)
  );
  const content = matchedPath ? projectContentFiles[matchedPath].default || projectContentFiles[matchedPath] : {};

  return {
    ...indexItem,
    ...content,
  };
}

/**
 * Retrieves featured projects.
 */
export function getFeaturedProjects() {
  return getAllProjects().filter((p) => p.featured);
}
