import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const SOURCES = [
  {
    name: 'foxess-banner-1',
    variant: 'mobile',
    widths: [640, 828, 1080],
    maxBytes: 80 * 1024,
    url: 'https://export-download.canva.com/kxZYs/DAHc16kxZYs/-1/0/0001-1743417654049439177.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYCGKMUH7IWBH45X%2F20261207%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261207T121458Z&X-Amz-Expires=72416&X-Amz-Signature=f824f1650338271a475028e7cb2dc6790b23e7983bf184438548334e6c155623&X-Amz-SignedHeaders=host%3Bx-amz-expected-bucket-owner&response-expires=Tue%2C%2008%20Dec%202026%2008%3A21%3A54%20GMT',
  },
  {
    name: 'foxess-banner-2',
    variant: 'mobile',
    widths: [640, 828, 1080],
    maxBytes: 80 * 1024,
    url: 'https://export-download.canva.com/J6j_Q/DAHdHsJ6j_Q/-1/0/0001-4021113164082692512.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYCGKMUH7IWBH45X%2F20261207%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261207T134843Z&X-Amz-Expires=65321&X-Amz-Signature=260a43e21fc7f609f244ab5e1b1ea5ad91a28b151e31ecc13b7e5230844c0ef5&X-Amz-SignedHeaders=host%3Bx-amz-expected-bucket-owner&response-expires=Tue%2C%2008%20Dec%202026%2007%3A57%3A24%20GMT',
  },
  {
    name: 'foxess-banner-3',
    variant: 'mobile',
    widths: [640, 828, 1080],
    maxBytes: 80 * 1024,
    url: 'https://export-download.canva.com/kvsxc/DAHdHukvsxc/-1/0/0001-8987457655367923868.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYCGKMUH7IWBH45X%2F20261207%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261207T222726Z&X-Amz-Expires=37151&X-Amz-Signature=1a0485ea8e3c1d8b709744d37ae9b8ba1682e1b446b16f0dac74a337cca4e547&X-Amz-SignedHeaders=host%3Bx-amz-expected-bucket-owner&response-expires=Tue%2C%2008%20Dec%202026%2008%3A46%3A37%20GMT',
  },
]

const outDir = path.resolve('src/assets/hero-images')
sharp.cache(false)

console.log('| File | Dimensions | Quality | Size (KB) |')
console.log('| :--- | :---: | :---: | :---: |')

for (const item of SOURCES) {
  const res = await fetch(item.url)
  if (!res.ok) throw new Error(`Failed to download ${item.name}-${item.variant}: ${res.status}`)
  const srcBuf = Buffer.from(await res.arrayBuffer())

  for (const w of item.widths) {
    let quality = 82
    let outBuf = null
    while (quality >= 35) {
      outBuf = await sharp(srcBuf)
        .resize(w)
        .webp({ quality, effort: 5 })
        .toBuffer()
      if (outBuf.length <= item.maxBytes || quality <= 35) {
        break
      }
      quality -= 7
    }
    const meta = await sharp(outBuf).metadata()
    const fileName = `${item.name}-${item.variant}-${w}.webp`
    fs.writeFileSync(path.join(outDir, fileName), outBuf)
    console.log(`| ${fileName} | ${meta.width}x${meta.height} | q=${quality} | ${(outBuf.length / 1024).toFixed(1)} KB |`)
  }
}
