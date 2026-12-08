---
title: How to use
order: 20
tags: 'rosh-badges'
permalink: false
eleventyComputed:
  override:eleventyNavigation: false
---

To use the ROSH badges component, import it and include it in your page layout:

{% raw %}
```html
{% from "arns/components/rosh-badge/macro.njk" import roshBadge %}
<p>Badges for a case with all bands set.</p>

<div id="rosh-badge-low" class="govuk-!-margin-bottom-4">
  {{ roshBadge({data: roshDataLow }) }}
</div>
<div id="rosh-badge-medium" class="govuk-!-margin-bottom-4">
  {{ roshBadge({data: roshDataMedium }) }}
</div>
<div id="rosh-badge-high" class="govuk-!-margin-bottom-4">
  {{ roshBadge({data: roshDataHigh }) }}
</div>
<div id="rosh-badge-very-high" class="govuk-!-margin-bottom-4">
  {{ roshBadge({data: roshDataVeryHigh }) }}
</div>
```
{% endraw %}

For more details on available arguments and examples, see the [arguments](#arguments) section below.

## Arguments

{% include "docs/probation/components/ROSH-Badges/_arguments.md" %}
