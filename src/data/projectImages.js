// Imports every image in src/assets/projects and maps it by filename
const modules = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

export const PROJECT_IMAGES = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop(), url])
);