/**
 * Deploy the production build to GitHub Pages (gh-pages branch).
 *
 * Usage:  npm run deploy
 * The build is emitted with base `/mywebsite/` so assets resolve under
 * https://stamhkg.github.io/mywebsite/
 */
import { build } from 'vite';
import ghPages from 'gh-pages';

await build({ base: '/mywebsite/' });

await ghPages.publish('dist', {
  branch: 'gh-pages',
  message: 'chore: deploy to GitHub Pages',
  dotfiles: true,
});

console.log('Deployed to the gh-pages branch.');
console.log('Live at https://stamhkg.github.io/mywebsite/ once Pages is enabled.');
