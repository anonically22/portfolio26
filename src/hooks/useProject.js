import { useMemo } from 'react';
import { getProjectBySlug, getAllProjects, getFeaturedProjects } from '../lib/contentLoader.js';

/**
 * Custom hook to retrieve single project data by slug or all projects.
 * @param {string} [slug] 
 */
export function useProject(slug) {
  const project = useMemo(() => {
    if (!slug) return null;
    return getProjectBySlug(slug);
  }, [slug]);

  const allProjects = useMemo(() => getAllProjects(), []);
  const featuredProjects = useMemo(() => getFeaturedProjects(), []);

  return {
    project,
    allProjects,
    featuredProjects,
    notFound: Boolean(slug && !project),
  };
}
