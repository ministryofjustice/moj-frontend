# [13.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v13.0.1...v13.1.0) (2026-12-17)


### Features

* update the thumbnail image and bump pkg version for release ([#2911](https://github.com/ministryofjustice/moj-frontend/issues/2911)) ([2881504](https://github.com/ministryofjustice/moj-frontend/commit/28815043c154d327d133d95ee6e37063ffa2ac68))

## [13.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v13.0.0...v13.0.1) (2026-12-11)


### Bug Fixes

* **date-picker:** allow autocomplete parameter to be set by user, defaulting to off ([#2886](https://github.com/ministryofjustice/moj-frontend/issues/2886)) ([fd0421c](https://github.com/ministryofjustice/moj-frontend/commit/fd0421cc015363cec0a490e50473c33e2d7e519d)), closes [#2863](https://github.com/ministryofjustice/moj-frontend/issues/2863)

# [13.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v12.0.2...v13.0.0) (2026-12-07)


### Features

* **header:** Updated MOJ header component ([#2809](https://github.com/ministryofjustice/moj-frontend/issues/2809)) ([0b11111](https://github.com/ministryofjustice/moj-frontend/commit/0b111115028e0e53b7873a1463d52d9f7fb03619))
* move to using pkg urls for sass compilation for govuk-prototype kit support ([#2829](https://github.com/ministryofjustice/moj-frontend/issues/2829)) ([bb69dc4](https://github.com/ministryofjustice/moj-frontend/commit/bb69dc40a0157c34f3355e19c9c41eeac6a7b0de))


### BREAKING CHANGES

* **header:** Updates to the MOJ Header component to bring it up to
'Official' status. Archive the Primary Navigation component in favour of
the GOV.UK Service Navigation. Improved documentation and examples.
* This pull request updates the project to require and
use the Sass package importer (`pkg:` URLs), modernizing how Sass
dependencies are resolved and imported. It updates documentation, build
scripts, tests, and source files to use the Node.js package importer,
ensuring compatibility with Dart Sass 1.79.0+ and simplifying Sass
imports. The changes also clarify requirements for using MOJ Frontend
with the GOV.UK Prototype Kit.

**Build and tooling updates:**

* All Sass compilation commands and build scripts
(`.github/workflows/sass.yml`, `gulp/tasks/styles.js`, `package.json`)
now use the `--pkg-importer=node` flag or `NodePackageImporter` to
support `pkg:` URLs for package imports.

**Documentation improvements:**

* Updated documentation to explain the new requirement for Dart Sass
1.79.0+ and the Node.js package importer, including usage instructions
for both CLI and JavaScript API, and clarified that load paths alone do
not enable `pkg:` URLs.
* Updated prototyping guidance to require GOV.UK Prototype Kit v14+ for
compatibility with the Sass package importer.

**Source and test Sass imports:**

* Changed all internal Sass imports from paths like
`"govuk-frontend/dist/govuk/base"` to the new `pkg:` URL form (e.g.,
`"pkg:govuk-frontend/base"`) in both source files and Sass tests.

**Test suite updates:**

* Updated all Sass test helpers and Playwright component tests to use
`NodePackageImporter` instead of `loadPaths`, and added new tests to
ensure correct inheritance of configuration via both `pkg:` and
traditional load-path imports.

These changes ensure the project is compatible with the latest Sass best
practices and package resolution mechanisms.

## [12.0.2](https://github.com/ministryofjustice/moj-frontend/compare/v12.0.1...v12.0.2) (2026-12-04)


### Bug Fixes

* create a separate prototype-kit build of the sass ([#2834](https://github.com/ministryofjustice/moj-frontend/issues/2834)) ([b77f2db](https://github.com/ministryofjustice/moj-frontend/commit/b77f2db3c69df6a9cec75891dc1fd0b2f288760c))

## [12.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v12.0.0...v12.0.1) (2026-11-17)


### Bug Fixes

* **footer template :** remove redundant 'contentinfo' role from footer. ([#2775](https://github.com/ministryofjustice/moj-frontend/issues/2775)) ([2269e02](https://github.com/ministryofjustice/moj-frontend/commit/2269e02db5cd864adc47d6ebb14dd942ff95efcc))

# [12.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v11.1.0...v12.0.0) (2026-10-27)


### Features

* add nunjucks macro for scrollable pane ([#2709](https://github.com/ministryofjustice/moj-frontend/issues/2709)) ([e5e64a1](https://github.com/ministryofjustice/moj-frontend/commit/e5e64a143cc2b57ebecd67be7cc91c2f75701e1b))
* sass updates for govuk frontend compatibility ([#2728](https://github.com/ministryofjustice/moj-frontend/issues/2728)) ([42b61c2](https://github.com/ministryofjustice/moj-frontend/commit/42b61c201d7ca89480f40e7b57cf8ecf1b7598aa))


### BREAKING CHANGES

* The sass file has moved within the package.  If you are using the styles individually you will need to update the `@import` or `@use` statement in your application stylesheet.

You should switch to use the new nunjucks macro if you can.  If you are not using nunjucks in your service and using the component with html, you must ensure the component has a `role` of `region`, a `tabindex` attribute, and either an `aria-label` or `aria-labelledby` attribute.  Without these attributes the scrollable pane won’t work.  This is to ensure that the scrollable area is accessible for screenreader and keyboard users.

The scrollable pane no longer forces `white-space: nowrap` on table cell content at smaller screen sizes, as this could cause issues with longer content being forced onto a single line. You are now responsible for your table layout within the scrollable container and may need to adjust your css accordingly.
* The url for govuk-frontend within the moj-frontend src now does not
include `node_modules`. You must add node_modules to your Sass load
paths, by either:

* calling the Sass compiler from the command line with the `--load-path
node_modules` flag
* using the JavaScript API with `loadPaths: ['node_modules']` in the
options object

MOJ Frontend no longer configures GOV.UK Frontend internally.
Applications must configure GOV.UK Frontend directly **before** loading
MOJ Frontend.

MOJ Frontend will inherit `$govuk-page-width`, `$govuk-gutter`,
`$govuk-assets-path` by default. These can all be overridden by using
the equivalent moj-prefixed variable name.

**Before**
'moj-' prefixed variables proxied into govuk-frontend config within the
package.
```
@forward "node_modules/@ministryofjustice/frontend/moj/all" with (
  $moj-assets-path: "/assets/",
  $moj-page-width: 1200px,
  $moj-include-default-font-face: true
);

@forward "node_modules/govuk-frontend/dist/govuk";
```

**After**
Configure GOV.UK Frontend first. MOJ Frontend will then use this config
when it includes govuk-frontend in `@use` or `@forward` declarations

```
@forward "node_modules/govuk-frontend/dist/govuk" with (
  $govuk-assets-path: "/assets/",
  $govuk-page-width: 1200px,
  $govuk-include-default-font-face: true,
  $govuk-global-styles: true
);

// MOJ inherits GOV.UK page width and gutter by default
@forward "node_modules/@ministryofjustice/frontend/moj/all";
```

To use a different MOJ container width:
```
@forward "node_modules/@ministryofjustice/frontend/moj/all" with (
  $moj-page-width: 1400px
);
```

# [12.0.0-beta.2](https://github.com/ministryofjustice/moj-frontend/compare/v12.0.0-beta.1...v12.0.0-beta.2) (2026-09-30)


### Bug Fixes

* default to moj-assets-path to govuk-assets-path unless it is set ([231f5c9](https://github.com/ministryofjustice/moj-frontend/commit/231f5c94aa3678696065d2a0d1f1796df4a40794))


### Features

* remove node_modules from govuk-frontend url within moj-frontend src ([26e80c6](https://github.com/ministryofjustice/moj-frontend/commit/26e80c64652b151d204f109efd733fc4270818f4))


### BREAKING CHANGES

* The url for govuk-frontend within the moj-frontend src now does not include `node_modules`.

You must add node_modules to your Sass load paths, by either:

* calling the Sass compiler from the command line with the `--load-path node_modules` flag
* using the JavaScript API with `loadPaths: ['node_modules']` in the options object

# [12.0.0-beta.1](https://github.com/ministryofjustice/moj-frontend/compare/v11.2.0-beta.1...v12.0.0-beta.1) (2026-09-29)


### Bug Fixes

* reinstate the vendor/govuk-frontend file as it is used across moj-frontend ([90e6832](https://github.com/ministryofjustice/moj-frontend/commit/90e6832c39c02415fdaa1b610ae5ed1e447ec32b))


### Features

* allow moj-frontend to inherit $govuk-page-width with an override ([47b4f80](https://github.com/ministryofjustice/moj-frontend/commit/47b4f8067db2e6a41853bc32dace75560127c5ce))
* move govuk config outside moj-frontend ([2ea91af](https://github.com/ministryofjustice/moj-frontend/commit/2ea91af8940cae1530c747b424e6eed0d1059097))


### BREAKING CHANGES

* govuk config has been moved out of the moj-frontend
library.  Govuk-frontend must be configured with @use/@forward
**before** moj-frontend is included via @use/@forward.

Before:
```
@forward "node_modules/@ministryofjustice/frontend/moj/all" with (
  $moj-page-width: 1200px,
  $moj-include-default-font-face: true,
  $moj-global-styles: true

)
@forward "node_modules/govuk-frontend/dist/govuk";
```
After:
```
// configure govuk-frontend first
@forward "node_modules/govuk-frontend/dist/govuk" with (
  $govuk-page-width: 1200px,
  $govuk-include-default-font-face: true,
  $govuk-global-styles: true
);

// Configure moj-frontend (the internal use of govuk-frontend will use
// the settings from the @forward rule above)
@forward "node_modules/@ministryofjustice/frontend/moj/all" with (
  $moj-page-width: 1200px
);
```

# [11.2.0-beta.1](https://github.com/ministryofjustice/moj-frontend/compare/v11.1.0...v11.2.0-beta.1) (2026-09-24)


### Features

* update to govuk-frontend v6.2.0 ([ebefdad](https://github.com/ministryofjustice/moj-frontend/commit/ebefdadd1b23f34365e1544ee3a5e3380b215a78))
* wip ([ec420d5](https://github.com/ministryofjustice/moj-frontend/commit/ec420d55ca8aa05b25c2095d38f87bf4a0598e54))

# [11.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v11.0.1...v11.1.0) (2026-09-17)


### Bug Fixes

* **datepicker:** leadingZeros accepts boolean parameter ([#2640](https://github.com/ministryofjustice/moj-frontend/issues/2640)) ([e070b9a](https://github.com/ministryofjustice/moj-frontend/commit/e070b9a9575b779f01eaec32d4440b01daa9b916)), closes [#2639](https://github.com/ministryofjustice/moj-frontend/issues/2639)
* **dependencies:** update moment dependency to be pinned to a major release not specific version ([#2644](https://github.com/ministryofjustice/moj-frontend/issues/2644)) ([f31fe86](https://github.com/ministryofjustice/moj-frontend/commit/f31fe86ac34869cdba9bbc528c76a709d30e4052)), closes [#2646](https://github.com/ministryofjustice/moj-frontend/issues/2646)
* **notification badge:** add space between component class and custom classes ([#2642](https://github.com/ministryofjustice/moj-frontend/issues/2642)) ([d68a349](https://github.com/ministryofjustice/moj-frontend/commit/d68a349260b1628e2ecd82364e38784c7df7d813)), closes [#2648](https://github.com/ministryofjustice/moj-frontend/issues/2648)


### Features

* **search:** allow input.errorMessage to be passed through to the search input ([#2643](https://github.com/ministryofjustice/moj-frontend/issues/2643)) ([2725c10](https://github.com/ministryofjustice/moj-frontend/commit/2725c105a622f17e22728ea0daaec950f6572d4f)), closes [#2645](https://github.com/ministryofjustice/moj-frontend/issues/2645)

## [11.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v11.0.0...v11.0.1) (2026-09-04)


### Bug Fixes

* **search:** ensure `input` options are passed through to the search input in the component ([#2598](https://github.com/ministryofjustice/moj-frontend/issues/2598)) ([5d0a1ad](https://github.com/ministryofjustice/moj-frontend/commit/5d0a1ad2e7e2c852cbb5dc41ac77655d22e190a4)), closes [#2590](https://github.com/ministryofjustice/moj-frontend/issues/2590)

# [11.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v10.0.1...v11.0.0) (2026-08-25)


* feat(search)!: update to official ([#2530](https://github.com/ministryofjustice/moj-frontend/issues/2530)) ([1d74e59](https://github.com/ministryofjustice/moj-frontend/commit/1d74e59ed101c8ad2df12e0dcc7fcdac7f19cea6)), closes [#1382](https://github.com/ministryofjustice/moj-frontend/issues/1382)


### Bug Fixes

* **docs:** correct typo in date picker readme.md ([#2532](https://github.com/ministryofjustice/moj-frontend/issues/2532)) ([680ef90](https://github.com/ministryofjustice/moj-frontend/commit/680ef90e65dc855c843733afbe9b83f1edbc82e6))


### Features

* **add another:** add id attribute for component ([#2544](https://github.com/ministryofjustice/moj-frontend/issues/2544)) ([aebd781](https://github.com/ministryofjustice/moj-frontend/commit/aebd78179b7877ee380d608f8c809e0ae2bb47c8))
* **multi-file-upload:** add CSRF protection support for multi-file upload ([#2562](https://github.com/ministryofjustice/moj-frontend/issues/2562)) ([64014ef](https://github.com/ministryofjustice/moj-frontend/commit/64014ef701ee7ffe2c49adf33168027c7684b544)), closes [#504](https://github.com/ministryofjustice/moj-frontend/issues/504)


### BREAKING CHANGES

* Updates to the search component to bring it up to official status

* uses `<search>` element
* adds ability to add csrf token to form

## [10.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v10.0.0...v10.0.1) (2026-07-20)


### Bug Fixes

* rename to params for classes properly. ([#2503](https://github.com/ministryofjustice/moj-frontend/issues/2503)) ([f573f9a](https://github.com/ministryofjustice/moj-frontend/commit/f573f9a5780f5dc171e450534de6a782a8c1bdab))

# [10.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v9.0.0...v10.0.0) (2026-07-16)


* feat(add another)!: update add another to official ([#2198](https://github.com/ministryofjustice/moj-frontend/issues/2198)) ([b206dfe](https://github.com/ministryofjustice/moj-frontend/commit/b206dfeac784103e087032a9bbe8f4634353dac1))


### Bug Fixes

* Offering to add a class name to the PDS header component ([#2354](https://github.com/ministryofjustice/moj-frontend/issues/2354)) ([8d7eb54](https://github.com/ministryofjustice/moj-frontend/commit/8d7eb54911352be3d6d6f4bcf07b774fa63c0e08))


### BREAKING CHANGES

* Update add another component to official status.

Co-authored-by: Chris Pymm <chris.pymm@digital.justice.gov.uk>
Co-authored-by: chrispymm <595564+chrispymm@users.noreply.github.com>
Co-authored-by: Stevey <59696147+itsmestevey@users.noreply.github.com>
Co-authored-by: Chris Pymm <chris@chrispymm.co.uk>
Co-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>

# [9.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v8.0.1...v9.0.0) (2026-02-25)


* feat(v9.0.0)!: Update to support govuk-frontend v6.0.0 ([#2192](https://github.com/ministryofjustice/moj-frontend/issues/2192)) ([0728aff](https://github.com/ministryofjustice/moj-frontend/commit/0728affa1e6074cb4fbcf3a6caaf995de7e3dcae))


### BREAKING CHANGES

* Updates to MOJ Frontend to support all the changes in GOV.UK Frontend v6.0.0

## [8.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v8.0.0...v8.0.1) (2026-02-18)


### Bug Fixes

* **pds header:** update hover and focus states to meet WCAG AA contrast ([41fce95](https://github.com/ministryofjustice/moj-frontend/commit/41fce9558052bcca0779bc981213508f5b5059fb))
* **scrollable pane:** accessibility fixes ([#2109](https://github.com/ministryofjustice/moj-frontend/issues/2109)) ([205ab22](https://github.com/ministryofjustice/moj-frontend/commit/205ab225b31deb3796a703c84416198d16691744))

# [8.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v7.1.1...v8.0.0) (2025-12-17)

### BREAKING CHANGES

* pagination component updated to use GOV.UK pagination ([#2074](https://github.com/ministryofjustice/moj-frontend/issues/2074)) ([f546536](https://github.com/ministryofjustice/moj-frontend/commit/f5465360648cc37344e1b99df1dc56f8cc0ff299))

### Bug Fixes

* adjust margin for organisation name in header component ([#2085](https://github.com/ministryofjustice/moj-frontend/issues/2085)) ([a10e777](https://github.com/ministryofjustice/moj-frontend/commit/a10e777aad3aa0659a544ff5b33a4b5a954b54cb))

# [7.2.0 (Deprecated)](https://github.com/ministryofjustice/moj-frontend/compare/v7.1.1...v7.2.0) (2025-12-17)

This version was deprecated due to incorrect semver classification.

## [7.1.1](https://github.com/ministryofjustice/moj-frontend/compare/v7.1.0...v7.1.1) (2025-12-03)


### Bug Fixes

* Small adjustments PDS header and footer ([#2020](https://github.com/ministryofjustice/moj-frontend/issues/2020)) ([14394f9](https://github.com/ministryofjustice/moj-frontend/commit/14394f9ba989efd3f413396f3043d42726f0e96f))

# [7.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v7.0.0...v7.1.0) (2025-10-28)


### Features

* Update pds header with global navigation ([#1885](https://github.com/ministryofjustice/moj-frontend/issues/1885)) ([15b7306](https://github.com/ministryofjustice/moj-frontend/commit/15b7306abc35bc5a7aa1ffcb0ac3bb44a093c2a1))

# [7.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v6.0.0...v7.0.0) (2025-10-28)


* fix minDate bug ([#1884](https://github.com/ministryofjustice/moj-frontend/issues/1884)) ([#1887](https://github.com/ministryofjustice/moj-frontend/issues/1887)) ([fd6f5c0](https://github.com/ministryofjustice/moj-frontend/commit/fd6f5c04c6bd019c991135809fd37c89d62b56be)), closes [#923](https://github.com/ministryofjustice/moj-frontend/issues/923)


### Bug Fixes

* **multifileupload:** amend calls to callback functions to use statusText instead of responseText ([#1922](https://github.com/ministryofjustice/moj-frontend/issues/1922)) ([#1932](https://github.com/ministryofjustice/moj-frontend/issues/1932)) ([043dfa5](https://github.com/ministryofjustice/moj-frontend/commit/043dfa5870ed1e51ee2c1fbb67f54eb537de117a))
* **pagination:** fix page count totals in aria labels ([#1904](https://github.com/ministryofjustice/moj-frontend/issues/1904)) ([3a3aa3e](https://github.com/ministryofjustice/moj-frontend/commit/3a3aa3e54ebd47c89a4a6a90a5ab6eca88a77074))
* **scrollable pane:** fix affordance shadows not showing ([#1867](https://github.com/ministryofjustice/moj-frontend/issues/1867)) ([ebf12e2](https://github.com/ministryofjustice/moj-frontend/commit/ebf12e2806ac447a4a337c320f090ac7deebcd73)), closes [#1866](https://github.com/ministryofjustice/moj-frontend/issues/1866)


### BREAKING CHANGES

* `minDate` is now always inclusive. This means that the date passed for `minDate` will
always be available for selection.  You will need to amend the dates you pass to the component if you had been relying on the `minDate` not being selectable.

# [6.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v5.2.1...v6.0.0) (2025-10-01)


### Bug Fixes

* **types:** update initAll signature to match types expected by GOVUKFrontend.createAll() ([#1819](https://github.com/ministryofjustice/moj-frontend/issues/1819)) ([26ad7ca](https://github.com/ministryofjustice/moj-frontend/commit/26ad7ca0e09c4499db1b99a585239b33282b6570))


### Features

* Notification badge ([#1599](https://github.com/ministryofjustice/moj-frontend/issues/1599)) ([005299b](https://github.com/ministryofjustice/moj-frontend/commit/005299b8f328a22aa716340f1487f3bb7975f5a6))


### BREAKING CHANGES

* the spacing for the component has changed. This could affect the layout of UIs using the component.

You need to remove any spacing you’ve added to (or around) the component. This needs to be done in Figma designs and in code. 

* docs: add page to test positioning

* docs: styling changes

* docs: remove margin from layout tests

* docs: spacing adjustment

* docs: add placeholder pattern page

* docs: fix font size

* docs: linting

* docs: linting

* docs: add github discussion URL

* docs: add example image

* docs: updates

- Remove experimental pattern
- Add tabs
- Add two examples

* style: min-width fix

* style: change border to outline

* style: padding tweaks

* docs: wip add notification badge examples

* style: fix lint errors for notificaion badge scss

* docs: update notification badge tabs example to not use macro

* docs: remove visually hidden puntuation

removed the hidden comma for screenreaders as I don't think it's recommended

* docs: add draft content

* docs: example images

* docs: crit changes

* feat: update notification badge template

* docs: number update

* docs: add nunjucks arguments to notification badge

* docs: update example shortcode to automatically include arguments

Previously each example njk file needed to include a refernce to the the arguments file in its
frontmatter.  This was a bit redundant as the arguments file always has the same name as the
component and is always in the same location.  This PR updates the shortcode to extract the
arguments file name from the calling page, and automatically include the arguments markup if the
file exists.

* docs: content changes

* docs: image updates

* docs: fix height of initial example

* docs: add page to test positioning

* docs: styling changes

* docs: remove margin from layout tests

* docs: spacing adjustment

* docs: add placeholder pattern page

* docs: fix font size

* docs: linting

* docs: linting

* docs: add github discussion URL

* docs: add example image

* docs: updates

- Remove experimental pattern
- Add tabs
- Add two examples

* style: min-width fix

* style: change border to outline

* style: padding tweaks

* docs: wip add notification badge examples

* style: fix lint errors for notificaion badge scss

* docs: update notification badge tabs example to not use macro

* docs: remove visually hidden puntuation

removed the hidden comma for screenreaders as I don't think it's recommended

* docs: add draft content

* docs: example images

* docs: crit changes

* feat: update notification badge template

* docs: number update

* docs: add nunjucks arguments to notification badge

* docs: update example shortcode to automatically include arguments

Previously each example njk file needed to include a refernce to the the arguments file in its
frontmatter.  This was a bit redundant as the arguments file always has the same name as the
component and is always in the same location.  This PR updates the shortcode to extract the
arguments file name from the calling page, and automatically include the arguments markup if the
file exists.

* docs: content changes

* docs: image updates

* docs: fix height of initial example

* docs: show html tab for positioning example

* docs: new content

* docs: content changes

* docs: content update

* docs: guidance update

* docs: examples updates

* docs: add notification badge link example

* docs: update docs page to use notification badge link example

* docs: updates

* docs: final update

* docs: code tweak

* docs: fix links and curly quotes

* docs: coded example of 0 count

* docs: update example images

* docs: alt text

* docs: update image

* docs: update coded examples

* docs: team review

* docs(notification badge): control whitespace in nunjucks to prevent trailing spaces in links

* docs(notification badge): correct updated date for component

* style: adjust padding

* docs: adjust css and more

- example numbers
- release month

* docs: update examples

* docs: amend examples

* docs: fix list spacing

* docs: move example

* docs: alt text

* docs: link text tweak

* docs: link tweak

* docs(notification badge): correct updated date for component

* style: adjust padding

* docs: adjust css and more

- example numbers
- release month

* docs: update examples

* docs: amend examples

* docs: fix list spacing

* docs: move example

* docs: alt text

* docs: link text tweak

* docs: link tweak

* docs: add focus state to code blocks

* docs: update a11y-light code theme

* docs: update alt text

* docs: update coded examples

* docs: typo

* docs: nunjucks macro tweaks

## [5.2.1](https://github.com/ministryofjustice/moj-frontend/compare/v5.2.0...v5.2.1) (2025-09-24)


### Bug Fixes

* **datepicker:** change table role to application to force nvda out of browse mode ([#1799](https://github.com/ministryofjustice/moj-frontend/issues/1799)) ([e89b5bc](https://github.com/ministryofjustice/moj-frontend/commit/e89b5bc0cc214cacf143269d331cb794742ec0b7))

# [5.2.0](https://github.com/ministryofjustice/moj-frontend/compare/v5.1.5...v5.2.0) (2025-09-23)


### Features

* New component: PDS Header ([#1779](https://github.com/ministryofjustice/moj-frontend/issues/1779)) ([6a8e316](https://github.com/ministryofjustice/moj-frontend/commit/6a8e3169047d24d3205f9054ce1c6027a3ad31ab))

## [5.1.5](https://github.com/ministryofjustice/moj-frontend/compare/v5.1.4...v5.1.5) (2025-07-16)


### Bug Fixes

* **date picker:** fix enter key not submitting containing form ([#1594](https://github.com/ministryofjustice/moj-frontend/issues/1594)) ([bf30963](https://github.com/ministryofjustice/moj-frontend/commit/bf30963bc616b0334d5c0b0fe3032ce83e3ab905)), closes [#1591](https://github.com/ministryofjustice/moj-frontend/issues/1591)
* **sortable-table:** fix typos in viewbox attributes ([#1595](https://github.com/ministryofjustice/moj-frontend/issues/1595)) ([d086e1e](https://github.com/ministryofjustice/moj-frontend/commit/d086e1eab199413e1a033978dd99f75ef6db89e0))

## [5.1.4](https://github.com/ministryofjustice/moj-frontend/compare/v5.1.3...v5.1.4) (2025-06-23)


### Bug Fixes

* **interruption card:** fix specificity conflicts from govuk-frontend ([#1540](https://github.com/ministryofjustice/moj-frontend/issues/1540)) ([9009a0e](https://github.com/ministryofjustice/moj-frontend/commit/9009a0e65623a9236ccdeabd19ea953fa8412b3e))

## [5.1.3](https://github.com/ministryofjustice/moj-frontend/compare/v5.1.2...v5.1.3) (2025-05-02)


### Bug Fixes

* **dependencies:** set govuk-frontend peer depencency version appropriately ([#1416](https://github.com/ministryofjustice/moj-frontend/issues/1416)) ([3b431a9](https://github.com/ministryofjustice/moj-frontend/commit/3b431a94542dbfdbb2fa10a7219969fa217661c4))

## [5.1.2](https://github.com/ministryofjustice/moj-frontend/compare/v5.1.1...v5.1.2) (2025-04-09)


### Bug Fixes

* **add another:** increment indexes for select and textarea elements  ([#1367](https://github.com/ministryofjustice/moj-frontend/issues/1367)) ([756c030](https://github.com/ministryofjustice/moj-frontend/commit/756c030ecd410b84f95baad1cdafec94d3e01108))

## [5.1.1](https://github.com/ministryofjustice/moj-frontend/compare/v5.1.0...v5.1.1) (2025-04-08)


### Bug Fixes

* **sortable table:** use svg arrows instead of pseudo elements ([#1363](https://github.com/ministryofjustice/moj-frontend/issues/1363)) ([ffe7a2d](https://github.com/ministryofjustice/moj-frontend/commit/ffe7a2d82cd41db8f9d9c8feab37f4ba72712415))

# [5.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v5.0.0...v5.1.0) (2025-04-07)


### Features

* align with GOV.UK Frontend conventions ([#1304](https://github.com/ministryofjustice/moj-frontend/issues/1304)) ([d9d0a6f](https://github.com/ministryofjustice/moj-frontend/commit/d9d0a6f968035e9e7de9cbb8a0ba99e041b98852)), closes [#1128](https://github.com/ministryofjustice/moj-frontend/issues/1128) [#1259](https://github.com/ministryofjustice/moj-frontend/issues/1259)
* configure GOV.UK Prototype Kit for ES modules ([e6af988](https://github.com/ministryofjustice/moj-frontend/commit/e6af9888ba6314e244b3ce9549281f0d91c429a1))
* export MOJ Frontend version CSS custom property ([a03e3d1](https://github.com/ministryofjustice/moj-frontend/commit/a03e3d104d8ca32ee782aa547d4d2e645a49c9d3))
* match GOV.UK Frontend file naming conventions ([dbb30d5](https://github.com/ministryofjustice/moj-frontend/commit/dbb30d5901699652e6d51d41a496807f4387dc7a))
* update MOJ Frontend version using Rollup ([90ac49e](https://github.com/ministryofjustice/moj-frontend/commit/90ac49ebcb95272706ade31618674c4c22904172))

## [4.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v4.0.0...v4.0.1) (2025-03-11)


### Bug Fixes

* **button menu:** bring back optional `--inline` modifier ([45a10fd](https://github.com/ministryofjustice/moj-frontend/commit/45a10fdc1b7b9008e16cc9a08103a0b74084019e))

# [4.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.7.0...v4.0.0) (2025-03-11)


### Bug Fixes

* 1238 missing articles on index pages ([#1239](https://github.com/ministryofjustice/moj-frontend/issues/1239)) ([e582f75](https://github.com/ministryofjustice/moj-frontend/commit/e582f750bd6c388c17d6c1d5c186f076904e1e45))
* add ‘Alert’ to GOV.UK Prototype Kit ([75e324d](https://github.com/ministryofjustice/moj-frontend/commit/75e324d0aeaf0376ccd14434102916c062caa3ec))
* add ‘Date picker’ to GOV.UK Prototype Kit ([cb4d306](https://github.com/ministryofjustice/moj-frontend/commit/cb4d306207d66d84f315fcbf8e53beb32c767c4b))
* add ‘Multi file upload’ to GOV.UK Prototype Kit ([6f1cc71](https://github.com/ministryofjustice/moj-frontend/commit/6f1cc7196770326ddc2b37de2183411e07dc3a81))
* **alert:** avoid Sass deprecated `mixed-decls` ([d9db60d](https://github.com/ministryofjustice/moj-frontend/commit/d9db60da7aa54361085ad2b6e0b474773b6613db))
* **alert:** fix line-height on smaller screens ([#1202](https://github.com/ministryofjustice/moj-frontend/issues/1202)) ([a13fac4](https://github.com/ministryofjustice/moj-frontend/commit/a13fac4dad77979c923f0315808124c07159452d))
* avoid Sass deprecated `color-functions` and `global-builtin` ([cc1cc95](https://github.com/ministryofjustice/moj-frontend/commit/cc1cc95da7e28a3ac15f1291e84fc6566e444fb0))
* avoid Sass deprecated `mixed-decls` ([3b9d489](https://github.com/ministryofjustice/moj-frontend/commit/3b9d4890d93d61d1613021cae630b5586b248faf))
* avoid Sass deprecated `slash-div` ([72c187e](https://github.com/ministryofjustice/moj-frontend/commit/72c187e23b3ce6a4c8e979a49d1534600ceb22ec))
* **button menu:** item classes now only applied to the correct item ([#1265](https://github.com/ministryofjustice/moj-frontend/issues/1265)) ([423c61c](https://github.com/ministryofjustice/moj-frontend/commit/423c61c92d2d9f4a8033bce7e73fe80bbf195add)), closes [#969](https://github.com/ministryofjustice/moj-frontend/issues/969)
* ensure default `[@font-face](https://github.com/font-face)` can be excluded ([afe5f72](https://github.com/ministryofjustice/moj-frontend/commit/afe5f72eb4795d6d4ffa77f890c2bed6d250ef4e))
* maintain `require()` compatibility for filters ([b25ec12](https://github.com/ministryofjustice/moj-frontend/commit/b25ec1257f8e10ebbeb204955a7315224e9a43fb))
* **multi file upload:** Remove spurious ; characters from html ([#1200](https://github.com/ministryofjustice/moj-frontend/issues/1200)) ([e5a1968](https://github.com/ministryofjustice/moj-frontend/commit/e5a196860cb38eb847e0aca5b9b6a26fad93c5a1))
* remove button group `[@extend](https://github.com/extend)` to avoid duplicate styles ([403d3d0](https://github.com/ministryofjustice/moj-frontend/commit/403d3d065b1fc49d201c447c06ddd6397d95e8ef))
* render button menu without`--inline` modifier ([fd8802f](https://github.com/ministryofjustice/moj-frontend/commit/fd8802fd69702fe58fd2156b119465391f12d31b))
* support `assetPath` for header PNG fallbacks ([686a878](https://github.com/ministryofjustice/moj-frontend/commit/686a878fe90902f314edfe9f9d7bf62aeaaf7c7b))


### Documentation

* review and update production guidance ([#1252](https://github.com/ministryofjustice/moj-frontend/issues/1252)) ([13f8002](https://github.com/ministryofjustice/moj-frontend/commit/13f8002df691b37e42df37c00ab9e62c00c95f6e))


### Features

* exclude `[@font-face](https://github.com/font-face)` by default ([73bb09d](https://github.com/ministryofjustice/moj-frontend/commit/73bb09d92cbe7021cc4484757282e715d4a98030))
* migrate to Sass modules ([53b6b68](https://github.com/ministryofjustice/moj-frontend/commit/53b6b687beb1df8246d04f9f393f43671b2067e5))
* split out “base” Sass partial to align with GOV.UK Frontend ([f1ee95a](https://github.com/ministryofjustice/moj-frontend/commit/f1ee95afc830a1ed779e342863803a98e0423167))


### BREAKING CHANGES

* Ruby Sass, LibSass and Node Sass are no longer supported

# [3.7.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.6.3...v3.7.0) (2025-02-26)


### Bug Fixes

* ensure Dart Sass `file://` sources use relative paths ([11db6df](https://github.com/ministryofjustice/moj-frontend/commit/11db6dfe2fd145d09b798e69bb5b88909727653a))


### Features

* add source map support ([3c14da6](https://github.com/ministryofjustice/moj-frontend/commit/3c14da640de4f1e865c3d73cda8987a577631463))

## [3.6.3](https://github.com/ministryofjustice/moj-frontend/compare/v3.6.2...v3.6.3) (2025-02-26)


### Bug Fixes

* ensure `node_modules` is added to Sass load paths ([4c035f1](https://github.com/ministryofjustice/moj-frontend/commit/4c035f14a991429506638db954c4e3dd2de26140))
* ensure `peerDependencies` are installed ([69c8572](https://github.com/ministryofjustice/moj-frontend/commit/69c857272af3f4facd26d95a33dd305e86e3f7ec))

## [3.6.2](https://github.com/ministryofjustice/moj-frontend/compare/v3.6.1...v3.6.2) (2025-02-25)


### Bug Fixes

* revert to `$` for jQuery external global ([c722f15](https://github.com/ministryofjustice/moj-frontend/commit/c722f15f8129b00dcaab6c97deb518c404f81e0f))

## [3.6.1](https://github.com/ministryofjustice/moj-frontend/compare/v3.6.0...v3.6.1) (2025-02-25)


### Bug Fixes

* typo in status label comment ([7078172](https://github.com/ministryofjustice/moj-frontend/commit/70781721fc2f4e96b7e43b89f4d0a8495ed1e23d))

# [3.6.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.5.0...v3.6.0) (2025-02-25)


### Bug Fixes

* ignore build output from jest ([7f85d64](https://github.com/ministryofjustice/moj-frontend/commit/7f85d64154c9f174cca1ff44a9c26929a47a6181))
* ignore test files from gulp watch ([12494a3](https://github.com/ministryofjustice/moj-frontend/commit/12494a3b9e531e9297e538712237fa2400552ffb))


### Features

* default to ES module sources ([adab275](https://github.com/ministryofjustice/moj-frontend/commit/adab27543b0afdc3ae33c25d332a139d05789c95))
* export to ES modules ([8e8787a](https://github.com/ministryofjustice/moj-frontend/commit/8e8787a99aa6e9013a8e24de63e9df8f5cd3dbfd))
* swap JavaScript minifier from UglifyJS to terser ([a0e165a](https://github.com/ministryofjustice/moj-frontend/commit/a0e165aa5c3e05163f30d7cbec61812c1d61566d))

# [3.5.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.4.0...v3.5.0) (2025-02-25)


### Features

* migrate to bundled modules using Rollup ([#1149](https://github.com/ministryofjustice/moj-frontend/issues/1149)) ([411e8a3](https://github.com/ministryofjustice/moj-frontend/commit/411e8a3e6f3a32b8ecdb51c995ad1f3ec6b111a8))

# [3.4.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.3.1...v3.4.0) (2025-02-24)


### Bug Fixes

* **sortable table:** improve sorting of strings with a number prefix ([#1108](https://github.com/ministryofjustice/moj-frontend/issues/1108)) ([b424743](https://github.com/ministryofjustice/moj-frontend/commit/b4247438a3dc6787d63e681816585c2dc16c0210))


### Features

* **alert:** Add alert component, archive banner component ([0f8c6a7](https://github.com/ministryofjustice/moj-frontend/commit/0f8c6a7a89b24288ccb1bf25f673b703b5ef2cde))

## [3.3.1](https://github.com/ministryofjustice/moj-frontend/compare/v3.3.0...v3.3.1) (2025-01-09)


### Bug Fixes

* text color in interruption card and initAll function updates ([#1062](https://github.com/ministryofjustice/moj-frontend/issues/1062)) ([c8a3800](https://github.com/ministryofjustice/moj-frontend/commit/c8a3800e958682e2eced781f4e5ccf6ea13c3528)), closes [#1059](https://github.com/ministryofjustice/moj-frontend/issues/1059) [#1060](https://github.com/ministryofjustice/moj-frontend/issues/1060) [#1061](https://github.com/ministryofjustice/moj-frontend/issues/1061)

# [3.3.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.2.2...v3.3.0) (2024-12-20)


### Features

* **tabbed-view-documents:** tabbed view documentation ([#989](https://github.com/ministryofjustice/moj-frontend/issues/989)) ([5cc6185](https://github.com/ministryofjustice/moj-frontend/commit/5cc6185290b927cb353795663e8c4e99fc0ca306))

## [3.2.2](https://github.com/ministryofjustice/moj-frontend/compare/v3.2.1...v3.2.2) (2024-12-18)


### Bug Fixes

* include compiled css and js in the package ([#1028](https://github.com/ministryofjustice/moj-frontend/issues/1028)) ([c4f2d6f](https://github.com/ministryofjustice/moj-frontend/commit/c4f2d6f0103baa93338e8a044f4b655587f05990)), closes [#1024](https://github.com/ministryofjustice/moj-frontend/issues/1024)

## [3.2.1](https://github.com/ministryofjustice/moj-frontend/compare/v3.2.0...v3.2.1) (2024-12-12)


### Bug Fixes

* **header:** remove incorrectly applied filters to the header fallback crown image ([#997](https://github.com/ministryofjustice/moj-frontend/issues/997)) ([616280e](https://github.com/ministryofjustice/moj-frontend/commit/616280efb1fa547017b8ac5b00bb2d360f2036a8))

# [3.2.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.1.0...v3.2.0) (2024-12-10)


### Features

* Add interruption card ([#988](https://github.com/ministryofjustice/moj-frontend/issues/988)) ([506bf09](https://github.com/ministryofjustice/moj-frontend/commit/506bf093af938218bc9c63bd9b6d807c1dc06cd0)), closes [#930](https://github.com/ministryofjustice/moj-frontend/issues/930) [#956](https://github.com/ministryofjustice/moj-frontend/issues/956)

# [3.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v3.0.3...v3.1.0) (2024-11-26)


### Features

* **password reveal:** archiving password reveal component ([#962](https://github.com/ministryofjustice/moj-frontend/issues/962)) ([13c330f](https://github.com/ministryofjustice/moj-frontend/commit/13c330f6e1666215929b93db5ff463a44c54155e))

## [3.0.3](https://github.com/ministryofjustice/moj-frontend/compare/v3.0.2...v3.0.3) (2024-11-13)


### Bug Fixes

* **action bar:** adjust alignment of filter toggle button when next to menu button ([#921](https://github.com/ministryofjustice/moj-frontend/issues/921)) ([00fe2b9](https://github.com/ministryofjustice/moj-frontend/commit/00fe2b9370ae63f818fca8116f0c2a0504ecf75e))

## [3.0.2](https://github.com/ministryofjustice/moj-frontend/compare/v3.0.1...v3.0.2) (2024-11-05)


### Bug Fixes

* **banner:** apply custom classes when type is provided ([#887](https://github.com/ministryofjustice/moj-frontend/issues/887)) ([fa418d4](https://github.com/ministryofjustice/moj-frontend/commit/fa418d4f05c31955338b6affeeee9e5f2c01910a))
* **button menu:** fix alignment within moj-button-group without js ([#904](https://github.com/ministryofjustice/moj-frontend/issues/904)) ([9e6d87d](https://github.com/ministryofjustice/moj-frontend/commit/9e6d87dde20ef297a3ad00dfa8bd13b658701699))

## [3.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v3.0.0...v3.0.1) (2024-10-30)


### Bug Fixes

* **header:** coat of arms updates ([#888](https://github.com/ministryofjustice/moj-frontend/issues/888)) ([24ddc23](https://github.com/ministryofjustice/moj-frontend/commit/24ddc23fea560e9584222ef4d3f76ac5b77b7711))

# [3.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v2.2.4...v3.0.0) (2024-10-28)


### Features

* **button menu:** Button menu updates ([#825](https://github.com/ministryofjustice/moj-frontend/issues/825)) ([d989f2d](https://github.com/ministryofjustice/moj-frontend/commit/d989f2db452bfa4ac53c2e1d56346f50503c15fc))


### BREAKING CHANGES

* **button menu:** The component no longer handles being a button group, and it no longer responsively
switches between a button group and a button menu

* feat(button menu): wip - continued work on updated button menu

* feat(button menu): wip - work on styles and interaction details

* ci(husky): prevent husky failing on staging deploy

* docs(updating documentation content): updating button menu documentation content

* feat(button menu): final updates to button menu and adjust page header actions

* feat(button menu): create examples for button menu

* feat(button menu): remove menu and menuitem roles and switch to list

This is not a real "menu" in accessibility terms, so the role is incorrect, and using menuitem on the
items removes link/button semantics

* feat(button menu): update tests for new structure and test js and data api

* Changes to button menu guidance

- Added example images
- Updated 'help and feedback' partial
- Reviewed heading levels

* Updating example image

Updating example image

* feat(button menu): styling changes to improve accessibility

* feat(button menu): refactor initMenu method

* refactor(button menu): tidy up for code review

* feat(button menu): updates to identity bar and page header actions

* feat(button menu): changes from code review and add tests for single button instance

* feat(button menu): update examples to use secondary button style, fix chevron alignment

* Button menu updates

- Updated "what's new" on homepage
- Updated Get help and contribute section on button menu page
- Updated example images
- Reverted 'Suggest a change' box

* docs(identity bar component updates): updates to the identity bar component based on the button menu

* docs(updating documentation content): updating identity bar documentation

* docs(updating documentation content): updating button menu documentation

Adding link to GOV.UK Design System button group
Changing multiple mention of default
Changing Github content

* feat(button menu): set default example to use button tags

* docs(updating documentation content): updating button menu documentation

Including content about WCAG failure for using component as menu

* feat(button menu and date picker): update example images to png

* feat(page header actions): update to use moj-button-group instead of button-menu

* feat(button menu): update the nunjucks arguments documentation

* fix(button menu): add in anchor link to button attributes within nunjucks arguments

* fix(button menu): remove space to fix anchor link

* docs(button menu): fix references to input in items text and html docs

* docs(button menu): remove unnecessary govuk button include in default example

* docs(button menu): final few tweaks

* docs(button menu): minor content changes

* docs(identity bar): update relative links in page

* fix(button menu): fix button spacings on very small screens

## [2.2.4](https://github.com/ministryofjustice/moj-frontend/compare/v2.2.3...v2.2.4) (2024-09-25)


### Bug Fixes

* **all:** fix compiling of all.js ([#758](https://github.com/ministryofjustice/moj-frontend/issues/758)) ([5ee079b](https://github.com/ministryofjustice/moj-frontend/commit/5ee079bc4a721fcf596ed2c25a28ed89e0a182fe))

## [2.2.3](https://github.com/ministryofjustice/moj-frontend/compare/v2.2.2...v2.2.3) (2024-09-23)


### Bug Fixes

* **datepicker:** fix issues with leadingZeros config option ([#754](https://github.com/ministryofjustice/moj-frontend/issues/754)) ([5224918](https://github.com/ministryofjustice/moj-frontend/commit/5224918b6c95b103dac3b2e7d5dc8d57cb6fcc9f)), closes [#753](https://github.com/ministryofjustice/moj-frontend/issues/753)

## [2.2.2](https://github.com/ministryofjustice/moj-frontend/compare/v2.2.1...v2.2.2) (2024-09-19)


### Bug Fixes

* **datepicker:** prevent double initialization on datepicker components ([#752](https://github.com/ministryofjustice/moj-frontend/issues/752)) ([7f84baf](https://github.com/ministryofjustice/moj-frontend/commit/7f84baf1644727f6740f94a05a54ec45c87d4452)), closes [#751](https://github.com/ministryofjustice/moj-frontend/issues/751)

## [2.2.1](https://github.com/ministryofjustice/moj-frontend/compare/v2.2.0...v2.2.1) (2024-09-17)


### Reverts

* Revert "build(deployment): remove default cloudplatform site (#741)" (#743) ([814b20c](https://github.com/ministryofjustice/moj-frontend/commit/814b20cc1a909956848a350aa526e8d32806f027)), closes [#741](https://github.com/ministryofjustice/moj-frontend/issues/741) [#743](https://github.com/ministryofjustice/moj-frontend/issues/743)

# [2.2.0](https://github.com/ministryofjustice/moj-frontend/compare/v2.1.3...v2.2.0) (2024-07-31)


### Features

* **date picker:** add date picker component ([#601](https://github.com/ministryofjustice/moj-frontend/issues/601)) ([0f52877](https://github.com/ministryofjustice/moj-frontend/commit/0f52877e71849fabd3790464a51fffbb63151a74))

## [2.1.3](https://github.com/ministryofjustice/moj-frontend/compare/v2.1.2...v2.1.3) (2024-05-07)


### Bug Fixes

* package.json & package-lock.json to reduce vulnerabilities ([#592](https://github.com/ministryofjustice/moj-frontend/issues/592)) ([d815589](https://github.com/ministryofjustice/moj-frontend/commit/d815589db25e8cb958484e24ce21885d3893f5ee))

## [2.1.2](https://github.com/ministryofjustice/moj-frontend/compare/v2.1.1...v2.1.2) (2024-03-13)


### Bug Fixes

* **filter toggle button:** ensure button appears ([#581](https://github.com/ministryofjustice/moj-frontend/issues/581)) ([fbe6407](https://github.com/ministryofjustice/moj-frontend/commit/fbe6407e77e30ee4127d365148653abf85670f53))

## [2.1.1](https://github.com/ministryofjustice/moj-frontend/compare/v2.1.0...v2.1.1) (2024-02-19)


### Bug Fixes

* **sortable-table:** support mixed content and floating values ([e4f9e69](https://github.com/ministryofjustice/moj-frontend/commit/e4f9e69dacd41c9490429469f970c7df9bb5e2f8)), closes [#559](https://github.com/ministryofjustice/moj-frontend/issues/559)

# [2.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v2.0.1...v2.1.0) (2024-01-25)


### Features

* allow Elements to be used components' config ([372d70b](https://github.com/ministryofjustice/moj-frontend/commit/372d70b07d9efcbdd1da09a2a00a014305326d8a))
* **navigation:** enhance hover styles of navigation links ([cd0f9df](https://github.com/ministryofjustice/moj-frontend/commit/cd0f9df157baa4a4e91257d1b505a71833a38204)), closes [#447](https://github.com/ministryofjustice/moj-frontend/issues/447)
* **primary-navigation:** auto-hide search toggle when it loses focus ([bedd163](https://github.com/ministryofjustice/moj-frontend/commit/bedd163f6df9cd0da1ec86877094fdeddcfbeb31)), closes [#519](https://github.com/ministryofjustice/moj-frontend/issues/519)

## [2.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v2.0.0...v2.0.1) (2024-01-24)


### Bug Fixes

* **button-menu:** ensure button menu closes when tabbed away ([#549](https://github.com/ministryofjustice/moj-frontend/issues/549)) ([b223d40](https://github.com/ministryofjustice/moj-frontend/commit/b223d40adeb47d8d1c2e5708306e27edd33c81ff))

# [2.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.8.1...v2.0.0) (2024-01-08)


### Features

* add support for v5 of the Design System ([#528](https://github.com/ministryofjustice/moj-frontend/issues/528)) ([6bfd2a3](https://github.com/ministryofjustice/moj-frontend/commit/6bfd2a337a89490b0bf39854d41bb338fcf86065))


### BREAKING CHANGES

* This package no longer supports v3 or v4 of govuk-frontend
* This package no longer supports Internet Explorer 8

## [1.8.1](https://github.com/ministryofjustice/moj-frontend/compare/v1.8.0...v1.8.1) (2023-11-17)


### Bug Fixes

* **help and feedback missing destination:** page destination incorrect and causing a broken link ([#536](https://github.com/ministryofjustice/moj-frontend/issues/536)) ([3b4b9f7](https://github.com/ministryofjustice/moj-frontend/commit/3b4b9f794430335f6abeed7f8a585831125a2aa2))

# [1.8.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.7.0...v1.8.0) (2023-06-08)


### Features

* **filter component:** add parameter for apply filters button text ([#493](https://github.com/ministryofjustice/moj-frontend/issues/493)) ([5362f1e](https://github.com/ministryofjustice/moj-frontend/commit/5362f1e5a574ea1cc6356425a3fbeec4664f1917))

# [1.7.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.6...v1.7.0) (2023-06-07)


### Features

* **filter component:** add filter submit attribute params to allow customisation of button ([#492](https://github.com/ministryofjustice/moj-frontend/issues/492)) ([a42dca8](https://github.com/ministryofjustice/moj-frontend/commit/a42dca85464ebf1d64e2f6609c9e863cd04bb56c))

## [1.6.6](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.5...v1.6.6) (2023-03-21)


### Bug Fixes

* **prototype:** better support for GOV.UK Prototype Kit ([#466](https://github.com/ministryofjustice/moj-frontend/issues/466)) ([f2e6faa](https://github.com/ministryofjustice/moj-frontend/commit/f2e6faa581a8ae4bd0c5a305f37f9b3a998b4c7b)), closes [#465](https://github.com/ministryofjustice/moj-frontend/issues/465)

## [1.6.5](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.4...v1.6.5) (2023-03-10)


### Bug Fixes

* **sortable-table:** fix sorting for tables with row headers ([42bc5e1](https://github.com/ministryofjustice/moj-frontend/commit/42bc5e1db4e53353b6dc1920187f7ca7164791c7))

## [1.6.4](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.3...v1.6.4) (2023-01-09)


### Bug Fixes

* use syntax compatible with postcss-calc ([#435](https://github.com/ministryofjustice/moj-frontend/issues/435)) ([3f21884](https://github.com/ministryofjustice/moj-frontend/commit/3f2188420f5e8d330e918ca14270e1eb4215f704)), closes [#433](https://github.com/ministryofjustice/moj-frontend/issues/433)

## [1.6.4](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.3...v1.6.4) (2023-01-09)


### Bug Fixes

* use syntax compatible with postcss-calc ([#435](https://github.com/ministryofjustice/moj-frontend/issues/435)) ([3f21884](https://github.com/ministryofjustice/moj-frontend/commit/3f2188420f5e8d330e918ca14270e1eb4215f704)), closes [#433](https://github.com/ministryofjustice/moj-frontend/issues/433)

## [1.6.3](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.2...v1.6.3) (2022-11-14)


### Bug Fixes

* **component:** sort the columns of the sortable table on page load ([#406](https://github.com/ministryofjustice/moj-frontend/issues/406)) ([ed2056a](https://github.com/ministryofjustice/moj-frontend/commit/ed2056a0260b8448743445ca55404aa1beeb0780))

## [1.6.2](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.1...v1.6.2) (2022-10-31)


### Bug Fixes

* **deps:** update dependency govuk-frontend to v4 ([#403](https://github.com/ministryofjustice/moj-frontend/issues/403)) ([1684def](https://github.com/ministryofjustice/moj-frontend/commit/1684def0a1ab475783cf6b32f2ab651c843c59e8))

## [1.6.1](https://github.com/ministryofjustice/moj-frontend/compare/v1.6.0...v1.6.1) (2022-10-28)


### Bug Fixes

* **scrollable:** fix CSS shadow effect ([#381](https://github.com/ministryofjustice/moj-frontend/issues/381)) ([dce18d4](https://github.com/ministryofjustice/moj-frontend/commit/dce18d414719d17044a9328bc5fd8ff272b041a5))

# [1.6.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.5.0...v1.6.0) (2022-09-30)


### Features

* **prototype kit integration:** users of prototype-kit-v13 should have macros and filters available ([#378](https://github.com/ministryofjustice/moj-frontend/issues/378)) ([89cbf0a](https://github.com/ministryofjustice/moj-frontend/commit/89cbf0a442d3f8f1e53a40d94ab3518c365959b1))

# [1.5.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.4.2...v1.5.0) (2022-09-20)


### Features

* **password-reveal:** set spellcheck attribute to false ([#377](https://github.com/ministryofjustice/moj-frontend/issues/377)) ([04a8ee1](https://github.com/ministryofjustice/moj-frontend/commit/04a8ee18e4cd29bedb6077d4a482ca218a45897b))

## [1.4.2](https://github.com/ministryofjustice/moj-frontend/compare/v1.4.1...v1.4.2) (2022-05-18)


### Bug Fixes

* markup Banner components as regions ([#359](https://github.com/ministryofjustice/moj-frontend/issues/359)) ([d38fa96](https://github.com/ministryofjustice/moj-frontend/commit/d38fa96f20bffec36ce0a6ea737209be40e11a64))
* use inline SVGs ([#360](https://github.com/ministryofjustice/moj-frontend/issues/360)) ([1f89878](https://github.com/ministryofjustice/moj-frontend/commit/1f8987831d89b553cd5f08e3e086444835e24141)), closes [#162](https://github.com/ministryofjustice/moj-frontend/issues/162)

## [1.4.1](https://github.com/ministryofjustice/moj-frontend/compare/v1.4.0...v1.4.1) (2022-05-13)


### Bug Fixes

* upgrade moment from 2.29.2 to 2.29.3 ([#354](https://github.com/ministryofjustice/moj-frontend/issues/354)) ([e270876](https://github.com/ministryofjustice/moj-frontend/commit/e270876d6445938d8d758acd2e7234950943085e))

# [1.4.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.3.2...v1.4.0) (2022-04-25)


### Bug Fixes

* **multi-file-upload:** remove unsemantic HTML ([ed0f09c](https://github.com/ministryofjustice/moj-frontend/commit/ed0f09c50ca0064eead9f7503f1ab2da257a8f1e))
* **pagination:** improve accessibility of pagination component ([b820340](https://github.com/ministryofjustice/moj-frontend/commit/b8203400157dd3e1a502f57fd17b2a10c8f1f662)), closes [#161](https://github.com/ministryofjustice/moj-frontend/issues/161)
* **password-reveal:** improve screenreader labels ([f382f22](https://github.com/ministryofjustice/moj-frontend/commit/f382f22b5c6724c2cb37b41e2d787986f50974d8)), closes [#55](https://github.com/ministryofjustice/moj-frontend/issues/55)


### Features

* archive deprecated components ([3a8dedd](https://github.com/ministryofjustice/moj-frontend/commit/3a8dedd48fd99fad91abd2c753fe65b5a945296e))

## [1.3.2](https://github.com/ministryofjustice/moj-frontend/compare/v1.3.1...v1.3.2) (2022-04-20)


### Bug Fixes

* upgrade govuk-frontend from 3.11.0 to 3.14.0 ([dae25d1](https://github.com/ministryofjustice/moj-frontend/commit/dae25d147596380acba57905d63bedc24d9c0297))

## [1.3.1](https://github.com/ministryofjustice/moj-frontend/compare/v1.3.0...v1.3.1) (2022-04-06)


### Bug Fixes

* package.json & package-lock.json to reduce vulnerabilities ([fa7849b](https://github.com/ministryofjustice/moj-frontend/commit/fa7849b5d427b73e2d9e5c094f39d9fda26041fb))

# [1.3.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.2.0...v1.3.0) (2022-03-31)


### Bug Fixes

* **components:** ensure that custom attributes get a space inserted before each one (INC-435) ([2b16360](https://github.com/ministryofjustice/moj-frontend/commit/2b163603854623d34a6c059e61676790ce9a2c3f))
* package.json & package-lock.json to reduce vulnerabilities ([f759d34](https://github.com/ministryofjustice/moj-frontend/commit/f759d3471a2e673e1ebe3c47376e33ce2530aea7))


### Features

* **sub-navigation:** allow adding HTML classes to sub-navigation items ([81b60cb](https://github.com/ministryofjustice/moj-frontend/commit/81b60cb7c122508cd6bc60dd11e0acbb657ed192))

# [1.2.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.1.0...v1.2.0) (2022-01-10)


### Features

* **pagination:** allow customisation of pagination results text ([5771ca7](https://github.com/ministryofjustice/moj-frontend/commit/5771ca7f53a0f2aab546ae951d5af58a81e93e42)), closes [#293](https://github.com/ministryofjustice/moj-frontend/issues/293)

# [1.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v1.0.1-alpha...v1.1.0-alpha) (2021-12-20)


### Features

* **deps:** make dependencies explicit ([829da49](https://github.com/ministryofjustice/moj-frontend/commit/829da490085ffbe3751040932e4b91b149bd772c)), closes [#147](https://github.com/ministryofjustice/moj-frontend/issues/147)

## [1.0.1](https://github.com/ministryofjustice/moj-frontend/compare/v1.0.0-alpha...v1.0.1-alpha) (2021-11-24)


### Bug Fixes

* **sub-navigation:** add a default aria-label for sub navigation component ([4432bee](https://github.com/ministryofjustice/moj-frontend/commit/4432bee47a93387550e5e2bee1da05c3887d6632))

# [1.0.0](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.6-alpha...v1.0.0-alpha) (2021-10-26)


### Bug Fixes

* **filter:** ensure the clear link is shown ([4c23cbd](https://github.com/ministryofjustice/moj-frontend/commit/4c23cbd42cc45937b1ac5752aef2b1ded0e58ec2)), closes [#274](https://github.com/ministryofjustice/moj-frontend/issues/274)


### BREAKING CHANGES

* **filter:** Clear links will now be shown on Filter components.

## [0.2.6](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.5-alpha...v0.2.6-alpha) (2021-09-15)


### Bug Fixes

* **add-another:** shrink remove button ([#256](https://github.com/ministryofjustice/moj-frontend/issues/256)) ([9998b24](https://github.com/ministryofjustice/moj-frontend/commit/9998b24153fdf4040c4a4f28223f64e918e5dcc0))
* **assets:** adds missing apple touch icon images ([26ede43](https://github.com/ministryofjustice/moj-frontend/commit/26ede43933f92bb73e1a2aa1094e3573c0e11ef5))

## [0.2.5](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.4-alpha...v0.2.5-alpha) (2021-06-28)


### Bug Fixes

* **add-another:** find labels of affixed text inputs ([#186](https://github.com/ministryofjustice/moj-frontend/issues/186)) ([f211937](https://github.com/ministryofjustice/moj-frontend/commit/f2119377536cf1597a7aa723bdb356d8abdc916f)), closes [#185](https://github.com/ministryofjustice/moj-frontend/issues/185)

## [0.2.4](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.3-alpha...v0.2.4-alpha) (2021-05-19)


### Bug Fixes

* **ticket-panel:** Make default ticket panel have no border ([#158](https://github.com/ministryofjustice/moj-frontend/issues/158)) ([e7b7e42](https://github.com/ministryofjustice/moj-frontend/commit/e7b7e42a724f1f46ac22ab2c6bc277ba47090fed))

## [0.2.3](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.2-alpha...v0.2.3-alpha) (2021-05-11)


### Bug Fixes

* **add-another:** clear floating legend ([#154](https://github.com/ministryofjustice/moj-frontend/issues/154)) ([9f6a869](https://github.com/ministryofjustice/moj-frontend/commit/9f6a869ba8ed14612951d75a05b5d605e6ce9562)), closes [#152](https://github.com/ministryofjustice/moj-frontend/issues/152)

## [0.2.2](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.1-alpha...v0.2.2-alpha) (2021-03-31)


### Bug Fixes

* **ticket-panel:** fixes the colour options within the panel ([5717c27](https://github.com/ministryofjustice/moj-frontend/commit/5717c2799aa59d9de56a80da83cd45e07f553cc9))

## [0.2.1](https://github.com/ministryofjustice/moj-frontend/compare/v0.2.0-alpha...v0.2.1-alpha) (2021-01-15)


### Bug Fixes

* **rich-text-editor:** fix attribute prefix ([16f749d](https://github.com/ministryofjustice/moj-frontend/commit/16f749d903adea2b64e8d618999b557a27b4cdf6))

# [0.2.0](https://github.com/ministryofjustice/moj-frontend/compare/v0.1.0-alpha...v0.2.0-alpha) (2021-01-11)


### Features

* **add-another:** add to initAll ([4e0f798](https://github.com/ministryofjustice/moj-frontend/commit/4e0f798ad32850757b2f9c0f4b1a02b970163289))
* **multi-select:** add to initAll ([1fe780a](https://github.com/ministryofjustice/moj-frontend/commit/1fe780ac65ff0a583853e8cea6508db2fd505729))
* **password-reveal:** add data-module attribute ([d41cd0f](https://github.com/ministryofjustice/moj-frontend/commit/d41cd0f277f8bcfc99c679f8854f262db06bdbbf))
* **rich-text-editor:** add to initAll ([a487749](https://github.com/ministryofjustice/moj-frontend/commit/a487749651119326d5b352b3df378de919e2f1c0))
* **search-toggle:** add to initAll ([9251a38](https://github.com/ministryofjustice/moj-frontend/commit/9251a38a8d8a927e03654366e90c489baef7b4bd))
* **sortable-table:** add to initAll ([99751e4](https://github.com/ministryofjustice/moj-frontend/commit/99751e4a153085d58017ed4bd5a722615b573a50))

# [0.1.0](https://github.com/ministryofjustice/moj-frontend/compare/v0.0.23-alpha...v0.1.0-alpha) (2021-01-08)


### Features

* **component:** adds the new Ticket Panel component ([1565383](https://github.com/ministryofjustice/moj-frontend/commit/15653837333a50be6e9e5821315e6a629b21e0b1)), closes [#125](https://github.com/ministryofjustice/moj-frontend/issues/125)

## [0.0.23](https://github.com/ministryofjustice/moj-frontend/compare/v0.0.22-alpha...v0.0.23-alpha) (2020-12-29)


### Bug Fixes

* upgrade govuk-frontend from 3.10.0 to 3.10.1 ([a5335d7](https://github.com/ministryofjustice/moj-frontend/commit/a5335d7109c0b51caacfa11b9c8d92239ec18b48))

## [0.0.22](https://github.com/ministryofjustice/moj-frontend/compare/v0.0.21-alpha...v0.0.22-alpha) (2020-12-15)


### Bug Fixes

* upgrade govuk-frontend from 3.9.1 to 3.10.0 ([c8f58f8](https://github.com/ministryofjustice/moj-frontend/commit/c8f58f807e01c5c0b53e6a194bd26ea6c5d15594))

## [0.0.21](https://github.com/ministryofjustice/moj-frontend/compare/v0.0.20-alpha...v0.0.21-alpha) (2020-10-22)


### Bug Fixes

* fix for package contents not distributing correct files ([ffc5e43](https://github.com/ministryofjustice/moj-frontend/commit/ffc5e43679dea0ef19970578a919e35269dc21fc))

## [0.0.20](https://github.com/ministryofjustice/moj-frontend/compare/v0.0.19-alpha...v0.0.20-alpha) (2020-10-22)


### Bug Fixes

* potential fix for missing alpha dist tag in npm package ([cd8d74a](https://github.com/ministryofjustice/moj-frontend/commit/cd8d74a9fd620e5f54f92536f7dcc43ce39ec56f))

## [0.0.19](https://github.com/ministryofjustice/moj-frontend/compare/v0.0.18-alpha...v0.0.19-alpha) (2020-10-22)


### Bug Fixes

* upgrade govuk-frontend from 3.6.0 to 3.7.0 ([#100](https://github.com/ministryofjustice/moj-frontend/issues/100)) ([3498af0](https://github.com/ministryofjustice/moj-frontend/commit/3498af0fab6d8959ccdcda802bc2a2817c149c7f))
* upgrade moment from 2.26.0 to 2.27.0 ([#102](https://github.com/ministryofjustice/moj-frontend/issues/102)) ([611081a](https://github.com/ministryofjustice/moj-frontend/commit/611081a1c1627bb75b122bc26921c4c6e8cf0ce4))

## v0.0.19-alpha

* Fixes #84 "main" location in package.json is not correct
* Fixes #95 MOJ Header display and relating accessibility issues when `$govuk-global-styles` is not set
* Fixes inconsistencies with colour use between components
* Corrects default colours used within components
* Allows use of existing colour override variables supported by the GOV.UK Frontend
* Corrects other display and relating accessibility issues when `$govuk-global-styles` is not set

## v0.0.18-alpha

* Fix #88 where pagination results do not have font size specified
* Removed misleading reference to `$moj-image-url-function`

## v0.0.17-alpha

* JS can now be imported in things like Webpacks thanks to @gregtyler

## v0.0.16-alpha

* Change pagination arrows to use CSS like the back link. Thanks to @MalcolmVonMoJ.
* Fix add another component when a field has hint text. Thanks to @garyboyle (DWP).
* Fix #79 where colour wasn't wrapped in quotes and caused build errors. Thanks to @johnnolan.

## v0.0.15-alpha

* Fix Header component urls

## v0.0.14-alpha

* Fix prototype kit extensions path to macros
* Made header more flexible

## v0.0.13-alpha

* Add task list component
* Fixed bug with identity bar
* Fixed bug with page header actions
* Other miscellaneous fixes

## v0.0.12-alpha

* Update header component
* Update primary navigation component
* Update button menu component
* Other miscellaneous fixes

## v0.0.11-alpha

* Add side navigation component
* Change menu component to button menu
* Other miscellaneous fixes

## v0.0.10-alpha

* Multi file upload added
* Fix prototype kit extension paths

## v0.0.9-alpha

* Change namespacing. See [issue 6](https://github.com/ministryofjustice/moj-frontend/issues/6)
* Fix inline and toggle search
* Fix focus states for search and menu components

## v0.0.8-alpha

* Upgrade to GOV.UK Frontend v3.0.0

## v0.0.7-alpha

* Add messages component
* Update `mq` to `govuk-media-query` mixin in styles
* Update packages to fix vulnerabilities
* Other miscellaneous fixes

## v0.0.6-alpha

* Add filter toggle button component
* Fixes

## v0.0.5-alpha

* Fixes

## v0.0.4-alpha

* Add badge component
* Add banner component
* Add filter component
* Add identity bar component
* Add menu component (split buttons and button group)
* Add multi-select component
* Add password reveal
* Add rich-text editor component
* Add tag styles
* Add timeline component

Other:

* Add date filters and moment.js dependency

## v0.0.3-alpha

* Add add another component
* Add currency input component
* Add header component
* Add notification badge component
* Add organisation switcher component
* Add primary navigation component
* Add progress bar component
* Add sub-navigation component

## v0.0.2-alpha

* Add pagination component
* Add search component
* Add sortable table component

## v0.0.1-alpha

Initial commit
