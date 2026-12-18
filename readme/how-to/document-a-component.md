# Document a component

Component documentation lives in `docs/components/<component-name>/`. A
component page is assembled from an index page, tagged content sections and
example pages. The files are separate so that the site can display the
sections as tabs and examples in live previews.

## Directory structure

A typical component directory looks like this:

```text
docs/components/<component-name>/
├── <component-name>.11tydata.js
├── index.md
├── _overview.md
├── _how-to-use.md
├── _examples.md
├── _get-help-and-contribute.md
├── _arguments.md
└── examples/
    ├── examples.11tydata.js
    └── default/
        ├── index.njk
        ├── script.js         (optional)
        └── style.css         (optional)
```

| File or directory | What it does |
| --- | --- |
| `index.md` | The component's page and main metadata: title, summary, status and whether to show tabs. |
| `<component-name>.11tydata.js` | Component data such as the Github discussion link, Figma link, display name and tab collection. |
| `_overview.md`, `_how-to-use.md`, `_examples.md` | Content for individual documentation tabs. Each section can include Markdown, Nunjucks, examples and images. |
| `_get-help-and-contribute.md` | Includes the standard help and contribution content. |
| `_arguments.md` | Macro option table shown with colocated examples in the Nunjucks source tab. This file is ignored as a standalone Eleventy input and read by the example shortcode. |
| `examples/` | Live Nunjucks example pages used by the example shortcode. |
| `examples/examples.11tydata.js` | Shared settings for example pages, including their example layout and navigation behavior. |

The leading underscore in names such as `_overview.md` is a project
convention for internal section content. By itself it does not make the file a
tab, or prevent it from being built as a standalone page.
The `tags`, `order`, `permalink` and navigation data described below determine
how those files are collected and rendered. `_arguments.md` is a special case:
it's explicitly ignored by Eleventy and read by the example shortcode.

## Component data file

A component's own `{component-name}.11tydata.js` is used to add shared data that
is available to all the other files in the component directory. It usually
includes:

| Key | Required | Purpose |
| --- | --- | --- |
| `blockTitle` | optional | Display name used in contribution/help text; defaults to the page title when omitted. |
| `githuburl` | required | Link to the component or pattern discussion on Github. |
| `figma_link` | optional | Figma link used for the component examples. |
| `tabCollection` | required | Collection key used to find and order the pages displayed as content tabs. |

## Frontmatter

The component `index.md` page frontmatter sets the title, summary, status and
whether to show tabs. Data in this frontmatter overrides the component's shared
data file. But it *does not* cascade to the other files in the component directory.
Example frontmatter for a component page:

```yaml
---
title: My component
lede: A short description of the component.
tabs: true
redirect_from: components/old-component
status: Official
statusDate: March 2026
statusAction: Updated
---
```
| Key | Required | Purpose |
| --- | --- | --- |
| `title` | required | Page heading and navigation label. |
| `lede` | optional | Short summary shown under the page heading and in a component, page or pattern listings pages. |
| `tabs` | optional | Set to `true` to render the page's collected content as tabs. |
| `redirect_from` | optional | If a component has been moved, add the old url in order to generate a redirect. See [./add-a-redirect.md] |
| `status` | required | Content status: `Official`, `To be reviewed`, `Experimental` or `Archived`. |
| `statusDate` | required | Date or period displayed with the status. |
| `statusAction` | optional | Use to override the default status action if needed.  |

`status` and `statusDate` are used together to generate the status label for a
component, pattern or page.

> Updated in September 2026 

The action verb is automatically generated based on the `status` value. It can
be overridden with `statusAction` if the default verb is incorrect - for example when
an update has been made to a 'To be reviewed' component, but it has not moved to
'Official' yet.

Each other file within the component directory also needs frontmatter. Any file
that is intended to appear as a tab needs a `tags` value that matches the
`tabCollection` value from the component data file.

```yaml
---
title: Overview
order: 10
tags: 'my-component'
permalink: false
eleventyComputed:
  override:eleventyNavigation: false
---
```

| Key | Required | Purpose |
| --- | --- | --- |
| `title` | required | Tab heading and navigation label. |
| `order` | required | Number used to order the tabs in ascending numerical order. Use 10, 20, 30 and so on for easier content insertion  |
| `tags` | required | Tag used to collect the component's tab pages. Must match
the `tabCollection` value in the component data file. |
| `permalink` | required | Set to `false` so that the tab pages are not built as
standalone pages. |
| `eleventyComputed.override:eleventyNavigation` | required | Set to `false` so
that the tab pages are not included in the side navigation. |

Use the same tag on each section, and choose increasing order values for the
desired tab sequence (for example, 10, 20, 30). Files without that tag will
not appear in the component's tab collection. The `index.md` page itself does
not need the section tag.

## Coded examples

Examples are placed in the `examples/` directory within the component directory.
Each example lives in its own subdirectory, with an `index.njk` file containing
the example markup.

The examples directory also contains an `examples.11tydata.js` file that sets
the example layout and disables navigation for the example pages. It usually
includes:

| Key | Required | Purpose |
| --- | --- | --- |
| `layout` | required | Layout under `docs/_includes/layouts/`, usually `layouts/example.njk`. |
| `eleventyComputed.override:eleventyNavigation` | required | Set to `false` so that the example pages are not included in the side navigation. |
| arguments | required | name of the component's `_arguments.md` file, used in the Nunjucks source tab. |

Each example directory needs an `index.njk` file with the example markup. If
needed. This should contain a frontmatter block with a `title` for the example.

```yaml
---
title: Default example
---
```

Adding a `script.js` or `style.css` file in the example directory will add a
JavaScript or CSS tab to the example containing that code.

## Including a coded example in the documentation

To add a coded example to the content, use the `example` shortcode:

```njk
{% example template="examples/default", colocated=true, height=400 %}
```

| Key | Required | Purpose |
| --- | --- | --- |
| `template` | required | Path to the example directory, relative to the component directory. |
| `colocated` | required | Should always be 'true' |
| `height` | required | Height of the preview iframe in pixels. |
| `showTab` | optional | Set to `html` or `nunjucks` to make the respective tab
be open on page load. |

There is JavaScript to automatically resize the iframe to fit the content, but the `height` value should be set to a reasonable value to prevent the
page jumping when the example is first loaded, or if JavaScript is not working.

## Add an image

Put documentation images in `docs/assets/images/`, then reference them from a
Markdown or Nunjucks section. Make sure to use the `rev` and `url` filters. This
allows the build process to add a hash to the filename for correct caching. For
example:

```njk
<p>
  <img
    src="{{ 'assets/images/my-component-example.png' | rev | url }}"
    alt="Describe the information the image conveys."
  >
</p>
```

Wrapping the image in a `<p>` is necessary to ensure correct spacing in the
page. Work with a content designer to get good alternative text for all images (except decorative). 
