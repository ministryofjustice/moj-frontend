---
title: Overview
order: 10
tags: 'rosh-badge'
permalink: false
eleventyComputed:
  override:eleventyNavigation: false
---
{% set figmaTabContent %}
  <p>This component is in the ‘Assets’ tab in the PDS Figma Kit.</p>

  <p class="govuk-!-margin-0">
If you work for MOJ, you can view this component in the <a href="{{ figma_link }}">PDS Figma Kit.</a></p>
<p></p>
<p class="govuk-!-margin-0">
If you work outside MOJ, read the guidance on <a href="https://design-patterns.service.justice.gov.uk/prototyping/setting-up-figma-prototypes/#non-moj-staff-tab">setting up Figma prototypes for non-MOJ staff.</a></p>

{% endset %}

{% example template="examples/default", figmaTabContent=figmaTabContent, colocated=true, height=540 %}

## Overview

The ROSH badge component displays a person’s risk of serious harm (ROSH) based on the most recent assessment.

It’s shown as 1 of 4 risk bands: low, medium, high, and very high.

It allows users to quickly understand and interpret risk information.


## When to use
Use the ROSH badge component to display the ROSH band in prison and probation services. 

It's a lean component designed to be used where space is limited, for example in tables and cards.

An expanded variant that displays additional risk information (ROSH widget component) is in the [ARNS frontend component library](https://arns-frontend-components-dev.hmpps.service.justice.gov.uk/). 


## When not to use
The ROSH badge component should only be used to display a person’s ROSH band. Do not use it to display scores from other risk tools, or non-risk information (for example, a status).


## Similar or linked components
There are other risk components in the [ARNS frontend component library](https://arns-frontend-components-dev.hmpps.service.justice.gov.uk/). 

The ROSH badge is based on the [badge component](https://design-patterns.service.justice.gov.uk/components/badge/).

There’s also the [GOV.UK tag component](https://design-system.service.gov.uk/components/tag/).