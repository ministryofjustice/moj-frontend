To use the ROSH badges component, import it and include it in your page layout:

```html
{% import "moj/components/domain-specific/rosh-badges/macro.njk" as roshBadges %}

{{ roshBadges.roshBadges({
  name: 'User Name',
  servicesLink: '/services',
  services: [...]
}) }}
```

For more details on available arguments and examples, see the [arguments](#arguments) section below.
