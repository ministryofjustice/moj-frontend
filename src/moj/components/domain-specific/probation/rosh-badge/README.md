# ROSH badge

## Examples

```njk
{% from "moj/components/domain-specific/probation/rosh-badge/macro.njk" import roshBadge %}

{{ roshBadge({
  data: roshData
}) }}
```

## Arguments

This component accepts the following arguments.

### Container

| Name | Type     | Required | Description                                                                 |
| ---- | -------- | -------- | --------------------------------------------------------------------------- |
| data | RoshData | Yes      | Rosh data object containing an `assessment` with an `overallRisk` band. |

_Warning: If you’re using Nunjucks macros in production be aware that using HTML arguments, or ones ending with `.html` can be at risk from [cross-site scripting](https://www.owasp.org/index.php/Cross-site_Scripting_(XSS)) attacks. More information about security vulnerabilities can be found in the [Nunjucks documentation](https://mozilla.github.io/nunjucks/api.html#user-defined-templates-warning)._
