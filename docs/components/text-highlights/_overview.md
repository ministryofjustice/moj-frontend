---
title: Overview
order: 10
tags: 'text-highlights'
permalink: false
eleventyComputed:
  override:eleventyNavigation: false
---
<div class="img-container">
  <img src="/assets/images/submission-1793032843232/highlights-screenshot.png" alt="Three prison case notes demonstrating text highlights in three visual styles: a light blue background with a blue wavy underline; a light orange background with solid orange lines above and below the text; and overlapping highlights with a light orange background, solid orange lines above and below the text, and a blue wavy underline over the bottom orange line." />
</div>

## Overview

Text highlights can be used to accessibly highlight 2 different categories of information in the same passage of text.

They can be distinguish through the:

- opposing colours -- for users with visual conditions such as colour blindness 
- text decoration -- for users of Windows high contrast mode, or people with low to no perception of colour  
 
Users can identify the categories through:

- visually hidden text -- for screen-reader users
- a key, which you need to add -- for sighted users  
 
The highlights can also be overlaid, enabling users to identify that the categories apply to the highlighted text.
 
Do not change the colours or text decoration. They keep the component accessible.

### How Justice Redact uses the component 

In Justice Redact, the component has the following styles:

- blue with wavy text decoration to show what AI suggests could be redacted
- orange with overlines and underlines to show what the user has redacted
 
If you're planning to use these styles to apply and remove redactions, contact the Design System team at [design-system@justice.gov.uk](mailto:design-system@justice.gov.uk) to discuss patterns.  

### Contribute to this component

You can help develop this component by adding information to the [‘text highlights’ Github discussion](https://github.com/ministryofjustice/moj-frontend/discussions/2839). This helps other people to use it in their service.
