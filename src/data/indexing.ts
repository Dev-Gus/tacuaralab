// Read the build environment here so Astro config and page code share one gate.
export const INDEXABLE = process.env.INDEXABLE === 'true'
  && process.env.WORKERS_CI_BRANCH === 'main';
