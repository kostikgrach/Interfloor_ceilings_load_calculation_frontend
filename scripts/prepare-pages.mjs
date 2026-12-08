import { copyFile, writeFile } from 'node:fs/promises'

// Pages отдаёт 404.html для прямого входа на SPA-маршрут; BrowserRouter прочитает URL.
await copyFile('dist-pages/index.html', 'dist-pages/404.html')
await writeFile('dist-pages/.nojekyll', '')
