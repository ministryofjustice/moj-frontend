import path from 'path'
import { pathToFileURL } from 'url'

import { compileString, NodePackageImporter } from 'sass-embedded'

function compile(source, loadPaths = []) {
  return compileString(source, {
    importers: [new NodePackageImporter()],
    loadPaths,
    url: pathToFileURL(
      path.join(process.cwd(), 'tests/sass-tests/fixture.scss')
    ),
    quietDeps: true
  }).css
}

describe('MOJ asset settings', () => {
  test('defaults to the GOV.UK assets path', () => {
    const css = compile(`
      @use "../../src/moj/all" as moj;
      @use "pkg:govuk-frontend/base" as govuk;

      .result {
        --govuk-assets-path: #{govuk.$govuk-assets-path};
        --moj-assets-path: #{moj.$moj-assets-path};
      }
    `)

    expect(css).toContain('--govuk-assets-path: /assets/')
    expect(css).toContain('--moj-assets-path: /assets/')
  })

  test.each(['use', 'forward'])(
    'inherits GOV.UK assets configuration applied with @%s',
    (rule) => {
      const css = compile(`
        @${rule} "pkg:govuk-frontend" with (
          $govuk-assets-path: "/application-assets/"
        );

        @use "../../src/moj/all" as moj;

        .result {
          --moj-assets-path: #{moj.$moj-assets-path};
        }
      `)

      expect(css).toContain('--moj-assets-path: /application-assets/')
    }
  )

  test('inherits configuration from a GOV.UK load-path import', () => {
    const css = compile(
      `
        @use "govuk-frontend/dist/govuk" with (
          $govuk-assets-path: "/application-assets/"
        );
        @use "../../src/moj/all" as moj;

        .result {
          --moj-assets-path: #{moj.$moj-assets-path};
        }
      `,
      ['node_modules']
    )

    expect(css).toContain('--moj-assets-path: /application-assets/')
  })

  test.each(['use', 'forward'])(
    'allows the MOJ assets path to override the GOV.UK value with @%s',
    (rule) => {
      const css = compile(`
      @${rule} "pkg:govuk-frontend" with (
        $govuk-assets-path: "/application-assets/"
      );

      @use "../../src/moj/all" as moj with (
        $moj-assets-path: "/moj-assets/"
      );

      .result {
        --moj-assets-path: #{moj.$moj-assets-path};
      }
    `)

      expect(css).toContain('--moj-assets-path: /moj-assets/')
    }
  )
})
