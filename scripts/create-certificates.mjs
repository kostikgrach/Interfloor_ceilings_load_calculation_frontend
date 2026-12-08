import { mkdir, access, writeFile, copyFile, chmod } from 'node:fs/promises'
import { networkInterfaces } from 'node:os'
import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'

process.umask(0o077)
await mkdir('.certs', { recursive: true })
function openssl(...args) {
  const result = spawnSync('openssl', args, { stdio: 'inherit' })
  if (result.status !== 0) throw new Error('Не удалось выполнить openssl')
}
async function exists(path) { try { await access(path); return true } catch { return false } }
if (!await exists('.certs/ca.key') || !await exists('.certs/ca.crt')) {
  openssl('req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-sha256', '-days', '3650',
    '-keyout', '.certs/ca.key', '-out', '.certs/ca.crt', '-subj', '/CN=Interfloor Local Development CA',
    '-addext', 'basicConstraints=critical,CA:TRUE', '-addext', 'keyUsage=critical,keyCertSign,cRLSign')
}
const addresses = [...new Set([
  '127.0.0.1', '::1',
  ...Object.entries(networkInterfaces()).filter(([name]) => !/^(docker|br-|veth|tun|browbox)/.test(name))
    .flatMap(([, values]) => values ?? []).filter(info => info.family === 'IPv4' && !info.internal).map(info => info.address),
  ...process.argv.slice(2),
])]
if (addresses.some(ip => !/^[0-9a-f:.]+$/i.test(ip))) throw new Error('Передайте только IP-адреса')
await writeFile('.certs/server.ext', [
  'basicConstraints=critical,CA:FALSE', 'keyUsage=critical,digitalSignature,keyEncipherment',
  'extendedKeyUsage=serverAuth', `subjectAltName=DNS:localhost,${addresses.map(ip => `IP:${ip}`).join(',')}`, '',
].join('\n'))
openssl('req', '-new', '-newkey', 'rsa:2048', '-nodes', '-keyout', '.certs/cert.key',
  '-out', '.certs/cert.csr', '-subj', '/CN=localhost')
openssl('x509', '-req', '-in', '.certs/cert.csr', '-CA', '.certs/ca.crt', '-CAkey', '.certs/ca.key',
  '-CAcreateserial', '-out', '.certs/cert.crt', '-days', '365', '-sha256', '-extfile', '.certs/server.ext')
await chmod('.certs/ca.key', 0o600)
await chmod('.certs/cert.key', 0o600)
// Публичный корневой сертификат доступен по HTTP для установки на телефон.
await copyFile('.certs/ca.crt', 'public/local-ca.crt')
console.log('Сертификат создан для:', 'localhost', ...addresses)
console.log('Установите доверенным центром сертификации:', resolve('.certs/ca.crt'))
console.log('После смены IP повторите npm run certs. Корневой CA останется прежним.')
