---
title: How to use
order: 20
tags: 'rosh-badge'
permalink: false
eleventyComputed:
  override:eleventyNavigation: false
---

## How to use
Use the ROSH (risk of serious harm) badge component to display 1 of 4 risk bands.

It's a compact component designed to be used where space is limited, for example in tables and cards.

There's an expanded variant that displays additional risk information (ROSH widget component) in the [ARNS frontend component library](https://arns-frontend-components-dev.hmpps.service.justice.gov.uk/).


### Colour
There are specific outline and text colours assigned to each ROSH band. Do not use any other colours in the ROSH badge component.


### Content
The ROSH badge component should only display the name of the risk tool ('risk of serious harm' or 'ROSH') and the risk band.

If you have space, spell out ‘risk of serious harm’ in full. This is best practice for names of risk tools. 

However ‘ROSH’ is well understood by users, so you can use the acronym in the badge if there are space constraints. 


### Accessibility 
The component uses both colour and text to communicate the risk band to users, and the text meets the [WCAG Level AA colour contrast standard](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).