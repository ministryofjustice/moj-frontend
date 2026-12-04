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
{% import "moj/components/domain-specific/rosh-badges/macro.njk" as roshBadges %}

{{ roshBadges.roshBadges({
  name: 'User Name',
  servicesLink: '/services',
  services: [...]
}) }}
```
{% endraw %}

For more details on available arguments and examples, see the [arguments](#arguments) section below.

## Arguments

{% include "docs/probation/components/ROSH-Badges/_arguments.md" %}
