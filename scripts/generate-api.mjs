import { resolve } from 'node:path'
import { generateApi } from 'swagger-typescript-api'


await generateApi({
  fileName: 'Api.ts',
  output: resolve('src/api'),
  ...(process.argv.includes('--snapshot')
    ? { input: resolve('src/api/openapi.json') }
    : { url: process.env.OPENAPI_URL || 'http://localhost:3000/api-json' }),
  httpClientType: 'axios',
  moduleNameFirstTag: true,
  hooks: {
    onFormatRouteName: (route, name) => route.operationId || name,
  },
})
