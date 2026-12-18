---
title: Badge
status: To be reviewed
statusDate: June 2021
lede: "Use the badge component to highlight small details like an urgent case."
---

{% example template="examples/default", colocated="true", height=125 %}

## When to use

Use the badge component to highlight small details like an urgent case.

The badge is useful for drawing users attention to particular information. It should be used sparingly because when used a lot it loses its value.

In HMPPS digital services, you should only use the badge to show risk information.

### Similar or linked components

There's also the [GOV.UK tag component](https://design-system.service.gov.uk/components/tag/).

The [ROSH (risk of serious harm) badge](https://design-patterns.service.justice.gov.uk/probation/components/rosh-badge/) is a variant of the badge component used to display a person's risk of serious harm band in probation and prison services.

## How to use

The default, neutral badge is blue. Alternative styles are also available, for example, green and red.

{% example template="examples/complete", colocated="true", height=125 %}

{% example template="examples/urgent", colocated="true", height=125 %}

## Additional styles

There are a number of additional colour styles that can be used:

<table class="govuk-table">
<thead class="govuk-table__head">
  <tr class="govuk-table__row">
    <th class="govuk-table__header" scope="col">Class name</th>
    <th class="govuk-table__header" scope="col">badge</th>
  </tr>
</thead>
<tbody class="govuk-table__body">
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--purple</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--purple">Lorem ipsum 1</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--bright-purple</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--bright-purple">Lorem ipsum 2</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--red</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--red">Lorem ipsum 3</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--green</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--green">Lorem ipsum 4</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--blue</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--blue">Lorem ipsum 5</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--black</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--black">Lorem ipsum 6</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--grey</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--grey">Lorem ipsum 7</span>
    </td>
  </tr>
</tbody>
</table>

### With a size modifier

<table class="govuk-table">
<thead class="govuk-table__head">
  <tr class="govuk-table__row">
    <th class="govuk-table__header" scope="col">Class names</th>
    <th class="govuk-table__header" scope="col">badge</th>
  </tr>
</thead>
<tbody class="govuk-table__body">
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--purple moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--purple moj-badge--large">Lorem ipsum 1</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--bright-purple moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--bright-purple moj-badge--large">Lorem ipsum 2</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--red moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--red moj-badge--large">Lorem ipsum 3</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--green moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--green moj-badge--large">Lorem ipsum 4</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--blue moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--blue moj-badge--large">Lorem ipsum 5</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--black moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--black moj-badge--large">Lorem ipsum 6</span>
    </td>
  </tr>
  <tr class="govuk-table__row">
    <td class="govuk-table__cell">
      <code>moj-badge--grey moj-badge--large</code>
    </td>
    <td class="govuk-table__cell">
      <span class="moj-badge moj-badge--grey moj-badge--large">Lorem ipsum 7</span>
    </td>
  </tr>
</tbody>
</table>

## Research

This component has been used successfully in the following services:

- Claim fees for Crown court defence (Legal Aid Agency)
- Prisoner Escort Request (His Majesty’s Prison and Probation Service)
- Professional case manager (His Majesty’s Courts and Tribunals Service)
