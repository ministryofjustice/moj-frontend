import { execFileSync } from 'child_process'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync
} from 'fs'
import os from 'os'
import path from 'path'

/*
 * This test checks that MOJ Frontend’s built Sass works through the real Prototype Kit build, including inheriting GOV.UK settings.

1. `beforeAll` creates a temporary build directory and runs Gulp’s `build:stylesheets`. It copies the package metadata and plugin config alongside the generated Sass.
2. It creates a minimal temporary prototype, linking in the installed Prototype Kit, GOV.UK Frontend and the newly built MOJ package. Its generated package.json tells the Kit which plugins are installed.
3. The test writes a prototype settings.scss with custom GOV.UK values and an application.scss that outputs the corresponding MOJ values as CSS properties.
4. It runs the Kit’s `generateAssetsSync()` build, then checks the resulting CSS contains those values and a MOJ selector.
5. `afterAll` deletes the temporary files.
*
*/

describe('Prototype Kit Sass entrypoint', () => {
  let temporaryPath
  let projectPath

  beforeAll(() => {
    temporaryPath = mkdtempSync(path.join(os.tmpdir(), 'moj-kit-sass-'))
    const buildPath = path.join(temporaryPath, 'build')
    projectPath = path.join(temporaryPath, 'prototype')
    mkdirSync(buildPath)
    for (const name of ['src', 'node_modules', 'postcss.config.mjs']) {
      symlinkSync(
        path.join(process.cwd(), name),
        path.join(buildPath, name),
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
        buildPath,
        'build:stylesheets'
      ],
      { cwd: buildPath }
    )

    const packagePath = path.join(buildPath, 'package')
    for (const name of ['package.json', 'govuk-prototype-kit.config.json']) {
      copyFileSync(
        path.join(process.cwd(), 'package', name),
        path.join(packagePath, name)
      )
    }

    const nodeModules = path.join(projectPath, 'node_modules')
    mkdirSync(path.join(nodeModules, '@ministryofjustice'), { recursive: true })
    for (const name of ['govuk-prototype-kit', 'govuk-frontend']) {
      symlinkSync(
        path.join(process.cwd(), 'node_modules', name),
        path.join(nodeModules, name),
        'junction'
      )
    }
    symlinkSync(
      packagePath,
      path.join(nodeModules, '@ministryofjustice/frontend'),
      'junction'
    )
    const dependencies = Object.fromEntries(
      [
        'govuk-prototype-kit',
        'govuk-frontend',
        '@ministryofjustice/frontend'
      ].map((name) => {
        const { version } = JSON.parse(
          readFileSync(path.join(nodeModules, name, 'package.json'), 'utf8')
        )
        return [name, version]
      })
    )
    writeFileSync(
      path.join(projectPath, 'package.json'),
      JSON.stringify({ dependencies })
    )
  })

  afterAll(() => {
    if (temporaryPath) rmSync(temporaryPath, { recursive: true, force: true })
  })

  test('compiles the configured stylesheet and inherits GOV.UK settings', () => {
    const sassPath = path.join(projectPath, 'app/assets/sass')
    mkdirSync(sassPath, { recursive: true })
    writeFileSync(
      path.join(sassPath, 'settings.scss'),
      `
      $govuk-assets-path: "/custom-assets/";
      $govuk-page-width: 1100px;
      $govuk-gutter: 40px;
      `
    )
    writeFileSync(
      path.join(sassPath, 'application.scss'),
      `
      .result {
        --assets-path: #{$moj-assets-path};
        --page-width: #{$moj-page-width};
        --gutter: #{$moj-gutter};
      }
      `
    )
    const buildScript = path.join(projectPath, 'build-kit.cjs')
    writeFileSync(
      buildScript,
      "require('govuk-prototype-kit/lib/build').generateAssetsSync()"
    )
    execFileSync(process.execPath, [buildScript], {
      cwd: projectPath,
      env: {
        ...process.env,
        KIT_PROJECT_DIR: projectPath,
        BASE_PLUGINS: JSON.stringify(['govuk-prototype-kit', 'govuk-frontend'])
      }
    })
    const css = readFileSync(
      path.join(projectPath, '.tmp/public/stylesheets/application.css'),
      'utf8'
    )

    expect(css).toContain('--assets-path: /custom-assets/')
    expect(css).toContain('--page-width: 1100px')
    expect(css).toContain('--gutter: 40px')
    expect(css).toContain('.moj-width-container')
  })
})
