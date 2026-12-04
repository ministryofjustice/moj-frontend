import { execFileSync } from 'child_process'
import { mkdtempSync, rmSync, symlinkSync } from 'fs'
import os from 'os'
import path from 'path'
import { pathToFileURL } from 'url'

import { compileString, NodePackageImporter } from 'sass-embedded'

import pluginConfig from '../../package/govuk-prototype-kit.config.json'

describe('Prototype Kit Sass entrypoint', () => {
  let projectPath

  beforeAll(() => {
    projectPath = mkdtempSync(path.join(os.tmpdir(), 'moj-kit-sass-'))
    for (const name of ['src', 'node_modules', 'postcss.config.mjs']) {
      symlinkSync(
        path.join(process.cwd(), name),
        path.join(projectPath, name),
        name === 'postcss.config.mjs' ? 'file' : 'junction'
      )
    }

    execFileSync(
      process.execPath,
      [
        path.join(process.cwd(), 'node_modules/gulp/bin/gulp.js'),
        '--gulpfile',
        path.join(process.cwd(), 'gulpfile.js'),
        '--cwd',
        projectPath,
        'build:stylesheets'
      ],
      { cwd: projectPath }
    )
  })

  afterAll(() => {
    if (projectPath) rmSync(projectPath, { recursive: true, force: true })
  })

  test('compiles the configured stylesheet and inherits GOV.UK settings', () => {
    const entrypoint = path
      .join(projectPath, 'package', pluginConfig.sass[0])
      .replace(/\\/g, '/')
    const css = compileString(
      `
      $govuk-extensions-url-context: "/plugin-assets";
      $govuk-prototype-kit-major-version: 13;
      $govuk-assets-path: "/custom-assets/";
      $govuk-page-width: 1100px;
      $govuk-gutter: 40px;

      @import "node_modules/govuk-frontend/dist/govuk-prototype-kit/init";
      @import "${entrypoint}";

      .result {
        --assets-path: #{$moj-assets-path};
        --page-width: #{$moj-page-width};
        --gutter: #{$moj-gutter};
      }
      `,
      {
        loadPaths: [projectPath],
        importers: [new NodePackageImporter(projectPath)],
        url: pathToFileURL(path.join(projectPath, 'fixture.scss')),
        quietDeps: true,
        silenceDeprecations: ['import']
      }
    ).css

    expect(css).toContain('--assets-path: /custom-assets/')
    expect(css).toContain('--page-width: 1100px')
    expect(css).toContain('--gutter: 40px')
    expect(css).toContain('.moj-width-container')
  })
})
