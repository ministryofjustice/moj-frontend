const { join } = require('path')

const { glob } = require('glob')

const { compileStyles } = require('./styles')

async function buildStylesheets(destPath, { prototypeKit = false } = {}) {
  const modulePaths = await glob('moj/**/*.scss', {
    cwd: 'src',
    nodir: true
  })

  for (const modulePath of modulePaths) {
    await compileStyles(modulePath, {
      srcPath: 'src',
      destPath,
      output: {
        file: prototypeKit
          ? join('moj-prototype-kit', modulePath.slice(4))
          : modulePath
      },
      transform: prototypeKit
        ? (source) =>
            source.replace(
              /(@(?:use|forward)\s+["'])govuk-frontend\/dist\/govuk\//g,
              '$1node_modules/govuk-frontend/dist/govuk/'
            )
        : undefined
    })()
  }
}

module.exports = { buildStylesheets }
