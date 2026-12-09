# Documentation data and frontmatter

The documentation site is built from `docs/` with Eleventy. Page data comes
from global data files, directory data files, template data files and page
frontmatter. More specific data overrides values with the same name from a
less specific source. Use frontmatter for values specific to one page and
`.11tydata.js` files for values shared by a directory or its templates.

## Global data

Files in `docs/_data/` are available to every template by filename:

- `env.js` provides `env.isStaging`, `env.showCommunity` and `env.siteUrl`.
  `isStaging` is set when `ENV=staging`, and `siteUrl` can be overridden with
  `SITE_URL`.
- `statusInfo.json` provides `statusInfo` text used by the status label for
  `Official`, `To be reviewed`, `Experimental` and `Archived` content.

When adding or changing global data, check its consumers in `docs/_includes/`
and `11ty/`.

## Directory and template data

Eleventy data files named `<name>.11tydata.js` supply values to the matching
template or directory. The documentation uses these files to share component
metadata and configure examples. Follow the export style already used in the
directory you are changing.

Common component and pattern data:

| Key | Purpose |
| --- | --- |
| `blockTitle` | Display name used in contribution/help text; defaults to the page title when omitted. |
| `githuburl` | Link to the component or pattern discussion. |
| `figma_link` | Figma link shown with an example when supplied. For colocated examples this comes from the containing page's data. |
| `tabCollection` | Collection key used to find and order the pages displayed as content tabs. |
| `tab_warning` | Warning text passed to the example shortcode. |

Example directories commonly provide `layout: 'layouts/example.njk'` and an
`eleventyComputed` value that disables navigation for the example pages.
Component pages also use `arguments` to identify the component's argument
documentation.

## Page frontmatter

Use YAML between `---` delimiters at the start of a Markdown or Nunjucks page.
The following fields are used by the documentation site:

| Key | Purpose |
| --- | --- |
| `title` | Page heading and navigation label. |
| `layout` | Layout under `docs/_includes/layouts/`, for example `layouts/content.njk` or `layouts/example.njk`. |
| `permalink` | Output path. Use `false` for a source page that should not be emitted. |
| `permalinkBypassOutputDir` | Allows a permalink to write outside the normal output directory; used for the contribution app's generated navigation partial. |
| `redirect_from` | One old path or a list of paths. `docs/redirects.njk` reads this field to generate redirects. |
| `lede` | Short summary shown under the page heading and in component, page or pattern listings. |
| `status` | Content maturity label: `Official`, `To be reviewed`, `Experimental` or `Archived`. |
| `statusDate` | Date or period displayed with the status. |
| `type` | Content type used by the page layout, such as `component`, `page` or `pattern`. |
| `tabs` | Set to `true` to render the page's collected content as tabs. |
| `tabCollection` | Collection key for the tab pages; usually set in directory data. |
| `eleventyNavigation` | Navigation metadata such as `key`, `order`, `url` and `permalink`. The site uses the Eleventy Navigation plugin to build menus and listings. |

Other page-level fields are used where relevant: `subsection` supplies the
heading caption; `backLink` adds a back link; `showHelp` displays the help
section; `statusAction`, `contributorName` and `contributorTeam` customise
status information. Listing pages can use `allTitle` to override the listing
heading and `order` to control item order.

Example component page:

```yaml
---
title: Alert
tabs: true
status: Official
statusDate: February 2025
lede: A short description of the component.
---
```

Example navigation metadata:

```yaml
eleventyNavigation:
  key: Components
  order: 10
```

Use existing pages and data files as the source of truth for less common
fields. In particular, check the corresponding layout or shortcode before
adding new metadata: these values are application data, not a universal list
of supported Eleventy frontmatter options.
