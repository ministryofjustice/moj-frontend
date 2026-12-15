# Add a redirect

If a component is renamed or moved, a redirect should be added so that the old
url will redirect to the new page.

This is done by adding a `redirect_from` key to the front matter of the new
page. The value should be the old url, relative to the root of the site.

## Example

The `header` component was renamed to `moj-header`. The old url was `/components/header/` and the new url is `/components/moj-header/`.
To add a redirect, the front matter of the **new page** should include:

```yaml
redirect_from: components/header
```     
