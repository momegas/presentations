#!/usr/bin/env node

/**
 * Export presentation slides to PDF.
 *
 * Usage:
 *   1. Start the dev server:  npm run dev
 *   2. In another terminal:   npm run export-pdf
 *
 * Options:
 *   --dark       Export in dark mode (default: light)
 *   --url=URL    Custom base URL (default: http://localhost:3000)
 *   --out=FILE   Output filename (default: presentation.pdf)
 */

import puppeteer from 'puppeteer'
import fs from 'fs'
import path from 'path'

const TOTAL_SLIDES = 9
const VIEWPORT = { width: 1920, height: 1080 }
const TRANSITION_WAIT = 700 // ms to wait after each slide transition

// Parse CLI args
const args = process.argv.slice(2)
const dark = args.includes('--dark')
const urlArg = args.find(a => a.startsWith('--url='))
const outArg = args.find(a => a.startsWith('--out='))
const baseUrl = urlArg ? urlArg.split('=')[1] : 'http://localhost:3000'
const outFile = outArg ? outArg.split('=')[1] : 'presentation.pdf'

async function main() {
  console.log(`Exporting ${TOTAL_SLIDES} slides to ${outFile}...`)
  if (dark) console.log('Using dark mode')

  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  await page.setViewport(VIEWPORT)

  await page.goto(baseUrl, { waitUntil: 'networkidle0' })

  // Set dark mode if requested
  if (dark) {
    await page.evaluate(() => {
      document.documentElement.classList.add('dark')
    })
    await new Promise(r => setTimeout(r, 300))
  }

  const screenshots = []

  for (let i = 0; i < TOTAL_SLIDES; i++) {
    // Click the dot indicator to go to slide i
    await page.evaluate((slideIndex) => {
      const dots = document.querySelectorAll('[aria-label^="Go to slide"]')
      if (dots[slideIndex]) dots[slideIndex].click()
    }, i)

    await new Promise(r => setTimeout(r, TRANSITION_WAIT))

    const screenshotPath = path.join('scripts', `slide-${i}.png`)
    await page.screenshot({ path: screenshotPath, fullPage: false })
    screenshots.push(screenshotPath)
    console.log(`  Captured slide ${i + 1}/${TOTAL_SLIDES}`)
  }

  // Generate PDF: create a new page with all screenshots stacked
  const pdfPage = await browser.newPage()
  await pdfPage.setViewport(VIEWPORT)

  const imagesHtml = screenshots
    .map(s => {
      const abs = path.resolve(s)
      return `<img src="file://${abs}" style="width:100%;height:100vh;object-fit:contain;display:block;page-break-after:always;" />`
    })
    .join('\n')

  await pdfPage.setContent(`
    <html>
      <head>
        <style>
          * { margin: 0; padding: 0; }
          body { background: ${dark ? '#151515' : '#EDF0F5'}; }
          img:last-child { page-break-after: avoid; }
        </style>
      </head>
      <body>${imagesHtml}</body>
    </html>
  `, { waitUntil: 'networkidle0' })

  await pdfPage.pdf({
    path: outFile,
    width: `${VIEWPORT.width}px`,
    height: `${VIEWPORT.height}px`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  })

  console.log(`\nPDF saved to ${outFile}`)

  // Clean up temp screenshots
  for (const s of screenshots) {
    fs.unlinkSync(s)
  }

  await browser.close()
}

main().catch(err => {
  console.error('Export failed:', err)
  process.exit(1)
})
