import { execFileSync } from 'child_process'
import { mkdtempSync, rmSync } from 'fs'
import os from 'os'
import path from 'path'
import { pathToFileURL } from 'url'

import { compileString } from 'sass-embedded'

import pluginConfig from '../../package/govuk-prototype-kit.config.json'

describe('Prototype Kit Sass entrypoint', () => {
  let outputPath

  beforeAll(() => {
    outputPath = mkdtempSync(path.join(os.tmpdir(), 'moj-kit-sass-'))
    execFileSync(
      process.execPath,
      [
        '-e',
        "const { buildStylesheets } = require('./gulp/tasks/package-styles'); buildStylesheets(process.argv[1]).then(() => buildStylesheets(process.argv[1], { prototypeKit: true }))",
        outputPath
      ],
      { cwd: process.cwd() }
    )
  })

  afterAll(() => {
    if (outputPath) rmSync(outputPath, { recursive: true, force: true })
  })

  test('compiles with the Kit load path and shares GOV.UK configuration', () => {
    const compile = (entrypoint, loadPaths) =>
      compileString(
        `
        @use "node_modules/govuk-frontend/dist/govuk" with (
          $govuk-assets-path: "/custom-assets/",
          $govuk-page-width: 1100px
        );
        @import "${entrypoint}";
        .result {
          --assets-path: #{$moj-assets-path};
          --page-width: #{$moj-page-width};
        }
        `,
        {
          loadPaths,
          url: pathToFileURL(path.join(process.cwd(), 'fixture.scss')),
          quietDeps: true,
          silenceDeprecations: ['import']
        }
      ).css

    const kitCss = compile(path.join(outputPath, pluginConfig.sass[0]), [
      process.cwd()
    ])
    const normalCss = compile(path.join(outputPath, 'moj/all.scss'), [
      process.cwd(),
      path.join(process.cwd(), 'node_modules')
    ])

    expect(kitCss).toContain('--assets-path: /custom-assets/')
    expect(kitCss).toContain('--page-width: 1100px')
    expect(kitCss).toEqual(normalCss)
  })
})
