# Documentation shortcodes and filters

The Eleventy configuration registers shortcodes from `11ty/shortcodes/`,
paired Nunjucks shortcodes from `11ty/paired-shortcodes/`, and filters from
`11ty/filters/`. This reference covers those project-specific registrations,
not Nunjucks' built-in filters or Eleventy's own features.

## Shortcodes

Single shortcodes do not wrap content:

| Shortcode | Arguments | Purpose |
| --- | --- | --- |
| `dateInCurrentMonth` | `day` | Returns a date string using the supplied day and the current month and year. For example, `{% dateInCurrentMonth 05 %}`. |
| `version` | None | Outputs the current version from `package/package.json`. |
| `example` | Named parameters described below | Renders an interactive example and its available source-code tabs. |

Use `example` with a template path relative to the page when `colocated` is
true; otherwise the path is relative to `docs/`:

```njk
{% example template="examples/default", colocated=true, height=540 %}
```

Its supported parameters are:

| Parameter | Purpose |
| --- | --- |
| `template` | Required path to the example directory, which must contain `index.njk`. |
| `colocated` | When true, resolves the template and optional `_arguments.md` beside the current page. Otherwise resolves from `docs/` and looks for shared arguments under `docs/_includes/arguments/`. |
| `height` | Height of the rendered example iframe. |
| `showTab` | Selects the initially shown source tab, such as `html` or `nunjucks`. |
| `figmaTabContent` | Optional content for the Figma tab. |

The example's `index.njk` frontmatter supplies its `title`; `figma_link` can
come from the example frontmatter or, for colocated examples, the containing
page's data. An adjacent `script.js` is included when present.

Paired shortcodes wrap their body content:

| Tags | Arguments | Purpose |
| --- | --- | --- |
| `banner` | Required banner title | Wraps body content in a GOV.UK notification banner. |
| `accordion` / `accordionSection` | Accordion: required `id`. Section: required `label`. | Adds labelled sections inside an accordion. |
| `tabs` / `tab` | Tabs: optional `style` and `label`. Tab: required `label`. | Wraps labelled tab panels. Set `style` to `paginate` to add next-tab links; the tab-list heading defaults to `Contents`. |

Example:

```njk
{% accordion "ethics" %}
  {% accordionSection "Discovery" %}
    Section content
  {% endaccordionSection %}
{% endaccordion %}
```

```njk
{% tabs %}
  {% tab "Overview" %}
    Tab content
  {% endtab %}
  {% tab "Further information" %}
    More content
  {% endtab %}
{% endtabs %}
```

For paginated tabs with a custom heading, pass `paginate` and then the heading:

```njk
{% tabs "paginate", "Contents" %}
  {% tab "Overview" %}Tab content{% endtab %}
{% endtabs %}
```

## Filters

Apply a filter with `{{ value | filterName }}`. Filters that take arguments
receive them after the filter name.

| Filter | Arguments | Purpose |
| --- | --- | --- |
| `capitaliseAcronyms` | None | Uppercases `MOJ` and `PDS` wherever they occur in a string. |
| `dedent` | `spaces` | Removes the specified number of leading spaces from each line when those characters are whitespace. |
| `dedentGovUkTabPanel` | Optional `spaces` (defaults to `2`) | Removes indentation from lines inside GOV.UK tab panels. |
| `getScriptPath` | None | Derives a sibling `script.js` path from an Eleventy input path. |
| `getStylesPath` | None | Derives a sibling `style.css` path from an Eleventy input path. |
| `inspect` | None | Formats a value for debugging as HTML. |
| `renderMarkdown` | None | Renders a Markdown string as HTML. |
| `renderMarkdownInline` | None | Renders inline Markdown as HTML. |
| `renderNunjucksString` | `context` (optional) | Renders a Nunjucks string with an optional context object. |
| `rev` | None | Adds a leading `/` to a path. In staging or production, it uses the matching revision-manifest path when present. |
| `timestamp` | None | Returns a JavaScript date's numeric timestamp (`getTime()`). |
| `upperFirst` | None | Uppercases the first character, using Lodash. |

`eleventyNavigation` is also added directly to the Nunjucks environment in
`.eleventy.js`; it is supplied by the Eleventy Navigation plugin rather than
the project's filter modules.
