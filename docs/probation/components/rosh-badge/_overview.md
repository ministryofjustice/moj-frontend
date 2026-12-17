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
<p aria-hidden="true"></p>
<p>
If you work outside MOJ, read the guidance on <a href="https://design-patterns.service.justice.gov.uk/prototyping/setting-up-figma-prototypes/#non-moj-staff-tab">setting up Figma prototypes for non-MOJ staff.</a></p>

{% endset %}

{% example template="examples/default", figmaTabContent=figmaTabContent, colocated=true, height=125 %}

## Overview

The ROSH badge component displays a person’s risk of serious harm (ROSH) from the latest assessment.

It shows the label **Risk of serious harm** and the overall risk band from that assessment. The band is shown as 1 of 4 values: LOW, MEDIUM, HIGH, or VERY HIGH.

The component uses the `roshBadge` Nunjucks macro. Pass a `data` object that contains an `assessment` with `overallRisk`. When `overallRisk` is missing, the badge shows UNKNOWN. When there is no assessment, the component renders nothing.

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

## How to use it in production

### First Steps

<h4 class="govuk-heading-m">1. Install the library</h3>

Install the package containing the components library using command:

<pre><code class="intro-code">npm i @ministryofjustice/hmpps-arns-frontend-components-lib</code></pre>
<p>
  This will result in the following being added to the <code class="intro-name">package.json</code> as a runtime dependency:
</p>
<pre><code class="intro-code">@ministryofjustice/hmpps-arns-frontend-components-lib": "x.y.z",</code></pre>

<h3 class="govuk-heading-m">2. Configure Nunjucks templates and setup function</h3>
<p>
  To use the Nunjucks (<code class="intro-name">.njk</code>) templates from the library in your project, update <code class="intro-name">server/utils/nunjucksSetup.ts</code>.
</p>
<p>
  Add the following path to the list of template directories when initialising the Nunjucks environment:
</p>
<pre><code class="intro-code">node_modules/@ministryofjustice/hmpps-arns-frontend-components-lib/dist/</code></pre>
<p>
  This path should be included in the configuration for:
</p>
<pre><code class="intro-code-block">const njkEnv = nunjucks.configure(...)</code></pre>
<p>
  Finally, call the setup function to register the library’s globals and filters with the Nunjucks environment:
</p>
<pre><code class="intro-code-block">arnsNunjucksSetup(njkEnv)</code></pre>

<h3 class="govuk-heading-m">3. Import the SCSS</h3>
<p>
  To include the library styles in your project, add the following import to your global stylesheet (usually <code class="intro-name">index.scss</code>):
</p>
<pre><code class="intro-code">@import "@ministryofjustice/hmpps-arns-frontend-components-lib/dist/all";</code></pre>

<h3 id="js-import" class="govuk-heading-m">4. Import and initialise the JavaScript</h3>
<p>
  Add the following to your global JavaScript file (typically <code class="intro-name">index.js</code>) to import
  and initialise the JavaScript required by the library components:
</p>
<pre><code class="intro-code">import * as arnsFrontend from "@ministryofjustice/hmpps-arns-frontend-components-lib/dist/js/all"</code></pre>
<pre><code class="intro-code">arnsFrontend.initAll()</code></pre>

<h3 class="govuk-heading-l">Using components</h3>

<h4 class="govuk-heading-m">1. Configure the data Layer</h4>
<p>
  Create and expose the <span class="intro-name">arnsComponents</code> instance within <code class="intro-name">dataAccess</code>.
</p>
<pre><code class="intro-code-block">
import { ArnsComponents } from '@ministryofjustice/hmpps-arns-frontend-components-lib'

export const dataAccess = () => {
  return {
    ...
    arnsComponents: new ArnsComponents(authClient, config.apis.arnsApi, logger),
    ...
  }
}
</code></pre>

<p>
  Ensure <code class="intro-name">ArnsComponents</code> is exported so it can be used by the service layer.
</p>
<pre><code class="intro-code-block">export { ArnsComponents }</code></pre>

<h3 class="govuk-heading-m">2. Add the service</h3>
<p>
  Add <code class="intro-name">arnsComponents</code> to your services and return it from the <code class="intro-name">services</code> function.
</p>
<pre><code class="intro-code-block">import { dataAccess } from '../data'

export const services = () => {
  const { ..., arnsComponents } = dataAccess()

  return {
    ...,
    arnsComponents,
    ...
  }
}

export type Services = ReturnType&lt;typeof services></code></pre>

<h4 class="govuk-heading-m">3. Configure the ARNS API</h4>
<p>
  Add the ARNS API configuration in <code class="intro-name">config.ts</code>.
</p>
<pre><code class="intro-code-block">apis: {
  arnsApi: { ... },
},</code></pre>

<h4 class="govuk-heading-m">4. Call the component service in a route</h4>
<p>
  Call the <code class="intro-name">arnsComponent</code> service once per page to retrieve data from the ARNS API.
  The service transforms the response into the format required by the library components.
</p>
<pre><code class="intro-code-block">
router.get('/some-route', async (req, res) => {
    const riskData = await arnsComponents.getRiskData(
      authClient, 'crn', 'X123456')

    res.render('pages/some-page', {
      ...,
      riskData,
      ...
    })
})
</code></pre>

<h4 class="govuk-heading-m">5. Learn more about individual components</h4>
<p>
  See the documentation for each component for more details on how to use it.
</p>
