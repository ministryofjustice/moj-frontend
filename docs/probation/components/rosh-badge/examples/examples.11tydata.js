export default {
  layout: 'layouts/example.njk',
  eleventyComputed: {
    'override:eleventyNavigation': false
  },
  tab_warning:
    'Before using this component in production, check the [documentation in the ARNS frontend components service documents design website](https://arns-frontend-components-dev.hmpps.service.justice.gov.uk/) for instructions on how to implement it.'
}
