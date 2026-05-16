import { copyFileSync } from 'node:fs'

// GitHub Pages SPA fallback: serve index.html for unknown routes
copyFileSync('docs/index.html', 'docs/404.html')
