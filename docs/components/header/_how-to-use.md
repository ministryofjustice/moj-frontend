---
title: How to use
order: 20
tags: moj-header
permalink: false
eleventyComputed:
  override:eleventyNavigation: false
---

## How to use

Add the MOJ header component to the top of every page in your service. 

You can view [guidance on choosing a header](/components/header/#overview-tab).

### Header contents 

<p><img src="{{ 'assets/images/header-anatomy.png' | rev | url }}" alt="Black MOJ header with five numbered annotations from left to right identifying: 1. organisation crest, 2. organisation name, 3. service name, 4. status tag and 5. available space on the right-hand side of the header."></p>

The MOJ header must contain the:
- crest (1)
- the organisation name (2), service name (3), or both 

You can also add:

- the [GOV.UK tag component](https://design-system.service.gov.uk/components/tag/) (4), for example, to show a 'DEV' environment label (use this sparingly and not for a product phase such as Beta)
- a user account area (5), for example, showing a username and sign-out link
- other global links to organisation or platform-wide destinations, for example, to support or feedback

In Figma, you can select 'custom', 'accounts area', or 'flexible (or mixed)' links. 

You can use the component's HTML slot to add other items to the right of the MOJ header. 

#### Crest

The crest is the government's Royal Coat of Arms. Do not remove the crest, or replace it with another brand logo. 

You can read [branding guidance on the Royal Coat of Arms](https://www.communications.gov.uk/publication/branding/). 

#### Organisation or service name

Add your organisation name, service name, or both. These go in the left hand side of the MOJ header. Only the name next to the crest is bolded.

You can make the organisation and service name smaller in Figma by selecting 'compact'. This may be helpful if you have a lot of items in the header.

['MOJ' is the correct style for 'Ministry of Justice'](/content-standards/style-guide/#:~:text=people%20on%20probation.-,MOJ,-Use%20MOJ%20for), rather than MoJ. 

By default, the service name links to the top level of your service’s domain (or `/`). You can change the link to point to another destination if that makes more sense for your service.  

You can make the organisation name a link too, but you do not need to. Avoid having the service and organisation name linking to the same destination, for accessibility and usability reasons. Do user research if you're not sure. 

#### Example of the service name in the service navigation component

<p><img src="{{ 'assets/images/header-service-navigation.png' | rev | url }}" alt="MOJ header featuring the organisation name. The GOV.UK service navigation component includes the ‘Manage your HCF cases’ service name, with navigation links for Your cases, All cases, Search and Reporting."></p>

Add your service name to the [GOV.UK service navigation component](https://design-system.service.gov.uk/components/service-navigation/). You can add it to the MOJ header instead if: 

- there's no room in the GOV.UK service navigation component
- you're not adding the organisation name to the header (and therefore the area in the header next to the crest would be blank)

Do not use the [primary navigation component](/components/primary-navigation/) to display the . It was archived in November 2026. 

#### Adding the service name without the organisation name

You can add the service name to the MOJ header (without the organisation name) if all of the following apply:

- it's an internal service
- the service contains the name of the organisation -- for example MOJ Forms
- you're confident that users will know that it's an MOJ service (or do not need to know)

#### User account area

You can make your own user account area in the MOJ header. This could include a:

- username -- which could be an email address
- link to a page for the user to manage their details 
- sign-out link

If your service displays email addresses in the header (or if you expect long user names) you may end up with a crowded header. The component has a maximum width for the username -- usernames longer than that will be cut off.

You might prefer to:

- remove the domain from the email address, for example, displaying 'alexander.watkins3' for 'alexander.watkins3@justice.gov.uk'
- remove the username (but not if users are sharing devices, for example, in a workplace)

#### Example of the MOJ header with service-level links

Keep global links in line (rather than stacked). 

<p><img src="{{ 'assets/images/header-user-account.png' | rev | url }}" alt=""></p>

#### Example of a stacked user account area

If you add 3 items (including 2 links) to the user account area, it's best to stack the items. This will help with spacing. 

<p><img src="{{ 'assets/images/header-user-account-stacked.png' | rev | url }}" alt=""></p>

### Using the MOJ header with the notification badge component

<p><img src="{{ 'assets/images/header-with-notification-badge.png' | rev | url }}" alt="MOJ header for the ‘Manage data’ service, with navigation links for Data submissions, Reports and Your Account. A red notification badge displays the number 5 next to the Data submissions link."></p>

You can view [guidance on using the MOJ header and notification badge components together](/components/notification-badge/). 

### What you cannot add

Do not add the following to the MOJ header:

- service navigation links (global links are OK)
- the [search component](/components/search/)
- the [GOV.UK language navigation component](https://design-system.service.gov.uk/components/language-navigation/) 

There’s not enough space in the MOJ header to add the [search component](/components/search/), and doing this would make the use of both components inconsistent.  

You could use the [GOV.UK service navigation component](https://design-system.service.gov.uk/components/service-navigation) to allow users to:

- navigate to different parts of your service
- find useful links and tools
- search your service
