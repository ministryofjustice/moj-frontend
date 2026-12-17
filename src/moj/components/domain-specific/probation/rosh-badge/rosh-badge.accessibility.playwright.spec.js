const path = require('path')

const AxeBuilder = require('@axe-core/playwright').default
const { test, expect } = require('@playwright/test')
const { compile, NodePackageImporter } = require('sass-embedded')

const { render, getExamples } = require('../../../../lib/components.js')

const COMPONENT_NAME = 'domain-specific/probation/rosh-badge'

let componentStyles

/**
 * Renders a named ROSH badge fixture into the page and injects component styles.
 *
 * @param {import('@playwright/test').Page} page
 * @param {Record<string, object>} examples
 * @param {string} exampleName
 */
async function setupPage(page, examples, exampleName) {
  const html = render(COMPONENT_NAME, examples[exampleName])
  await page.setContent(html)
  await page.addStyleTag({ content: componentStyles })
}

/**
 * @param {import('@playwright/test').Page} page
 * @returns {import('@playwright/test').Locator}
 */
function getBadge(page) {
  return page.locator('[data-badge-base]')
}

/**
 * The badge templates use `data-test-id` (ARNS convention), not Playwright's
 * default `data-testid`.
 *
 * @param {import('@playwright/test').Locator} $badge
 * @param {string} testId
 * @returns {import('@playwright/test').Locator}
 */
function getByTestId($badge, testId) {
  return $badge.locator(`[data-test-id="${testId}"]`)
}

test.describe('rosh badge accessibility', () => {
  let examples

  test.beforeAll(async () => {
    examples = await getExamples(COMPONENT_NAME)
    componentStyles = compile(path.join(__dirname, '_rosh-badge.scss'), {
      importers: [new NodePackageImporter()],
      quietDeps: true
    }).css
  })

  test.afterEach(async ({ page }) => {
    await page.setContent('')
  })

  // ---------------------------------------------------------------------------
  // Risk bands — accessibility and render behaviour
  // ---------------------------------------------------------------------------

  test('low — risk band, no score or static/dynamic tag', async ({ page }) => {
    await setupPage(page, examples, 'low')

    const $badge = getBadge(page)

    await expect($badge).toHaveClass(/arns-badge-base--low/)
    await expect($badge).toHaveAttribute(
      'data-badge-base',
      'Risk of serious harm LOW'
    )
    await expect(getByTestId($badge, 'nameAndBand')).toHaveText(
      'Risk of serious harm LOW'
    )
    await expect(getByTestId($badge, 'score')).toHaveCount(0)
    await expect(getByTestId($badge, 'staticOrDynamic')).toHaveCount(0)

    const results = await new AxeBuilder({ page })
      .include('[data-badge-base]')
      .analyze()
    expect(results.violations).toEqual([])
  })

  test('medium — risk band, no score or static/dynamic tag', async ({
    page
  }) => {
    await setupPage(page, examples, 'medium')

    const $badge = getBadge(page)

    await expect($badge).toHaveClass(/arns-badge-base--medium/)
    await expect($badge).toHaveAttribute(
      'data-badge-base',
      'Risk of serious harm MEDIUM'
    )
    await expect(getByTestId($badge, 'nameAndBand')).toHaveText(
      'Risk of serious harm MEDIUM'
    )
    await expect(getByTestId($badge, 'score')).toHaveCount(0)
    await expect(getByTestId($badge, 'staticOrDynamic')).toHaveCount(0)

    const results = await new AxeBuilder({ page })
      .include('[data-badge-base]')
      .analyze()
    expect(results.violations).toEqual([])
  })

  test('high — risk band, no score or static/dynamic tag', async ({ page }) => {
    await setupPage(page, examples, 'high')

    const $badge = getBadge(page)

    await expect($badge).toHaveClass(/arns-badge-base--high/)
    await expect($badge).toHaveAttribute(
      'data-badge-base',
      'Risk of serious harm HIGH'
    )
    await expect(getByTestId($badge, 'nameAndBand')).toHaveText(
      'Risk of serious harm HIGH'
    )
    await expect(getByTestId($badge, 'score')).toHaveCount(0)
    await expect(getByTestId($badge, 'staticOrDynamic')).toHaveCount(0)

    const results = await new AxeBuilder({ page })
      .include('[data-badge-base]')
      .analyze()
    expect(results.violations).toEqual([])
  })

  test('very high — risk band, no score or static/dynamic tag', async ({
    page
  }) => {
    await setupPage(page, examples, 'very high')

    const $badge = getBadge(page)

    await expect($badge).toHaveClass(/arns-badge-base--very-high/)
    await expect($badge).toHaveAttribute(
      'data-badge-base',
      'Risk of serious harm VERY HIGH'
    )
    await expect(getByTestId($badge, 'nameAndBand')).toHaveText(
      'Risk of serious harm VERY HIGH'
    )
    await expect(getByTestId($badge, 'score')).toHaveCount(0)
    await expect(getByTestId($badge, 'staticOrDynamic')).toHaveCount(0)

    const results = await new AxeBuilder({ page })
      .include('[data-badge-base]')
      .analyze()
    expect(results.violations).toEqual([])
  })

  test('unknown — null overall risk uses default styling', async ({ page }) => {
    await setupPage(page, examples, 'unknown')

    const $badge = getBadge(page)

    await expect($badge).toHaveClass(/arns-badge-base--default/)
    await expect($badge).toHaveAttribute(
      'data-badge-base',
      'Risk of serious harm UNKNOWN'
    )
    await expect(getByTestId($badge, 'nameAndBand')).toHaveText(
      'Risk of serious harm UNKNOWN'
    )
    await expect(getByTestId($badge, 'score')).toHaveCount(0)
    await expect(getByTestId($badge, 'staticOrDynamic')).toHaveCount(0)

    const results = await new AxeBuilder({ page })
      .include('[data-badge-base]')
      .analyze()
    expect(results.violations).toEqual([])
  })

  // ---------------------------------------------------------------------------
  // Empty / edge states
  // ---------------------------------------------------------------------------

  test('no assessment — renders nothing', async ({ page }) => {
    await setupPage(page, examples, 'no assessment')

    await expect(getBadge(page)).toHaveCount(0)
    await expect(page.locator('body')).toBeEmpty()
  })

  test('very high with underscore — display band is normalised', async ({
    page
  }) => {
    await setupPage(page, examples, 'very high with underscore')

    const $badge = getBadge(page)

    // Class matching uses the raw band before normalisation, so underscore
    // values fall through to the default style while display text is cleaned.
    await expect($badge).toHaveClass(/arns-badge-base--default/)
    await expect($badge).toHaveAttribute(
      'data-badge-base',
      'Risk of serious harm VERY HIGH'
    )
    await expect(getByTestId($badge, 'nameAndBand')).toHaveText(
      'Risk of serious harm VERY HIGH'
    )

    const results = await new AxeBuilder({ page })
      .include('[data-badge-base]')
      .analyze()
    expect(results.violations).toEqual([])
  })
})
