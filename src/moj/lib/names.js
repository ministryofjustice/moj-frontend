/**
 * Convert a kebab-cased string to a PascalCased one
 *
 * @param {string} value - Input kebab-cased string
 * @returns {string} Output PascalCased string
 */
function kebabCaseToPascalCase(value) {
  return (
    value
      .toLowerCase()
      .split('-')
      // capitalize each 'word'
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('')
  )
}

/**
 * Convert a kebab-cased string to a camelCased one
 *
 * @param {string} value - Input kebab-cased string
 * @returns {string} Output camelCased string
 */
function kebabCaseToCamelCase(value) {
  return kebabCaseToPascalCase(value).replace(/^./, (str) => str.toLowerCase())
}

/**
 * Domain-specific probation macros keep their PDS/ARNS names rather than the
 * standard `moj` prefix.
 *
 * @type {Record<string, string>}
 */
const domainSpecificMacroNames = {
  'domain-specific/probation/header': 'pdsHeader',
  'domain-specific/probation/footer': 'pdsFooter',
  'domain-specific/probation/rosh-badge': 'roshBadge'
}

/**
 * Convert component name to macro name
 *
 * Component names are kebab-cased (button, date-input), whilst macro names have
 * a `moj` prefix and are camel cased (mojButton, mojDateInput). Nested
 * component paths use the leaf name, unless a domain-specific override applies.
 *
 * @param {string} componentName - A kebab-cased component name
 * @returns {string} The name of its corresponding Nunjucks macro
 */
function componentNameToMacroName(componentName) {
  if (domainSpecificMacroNames[componentName]) {
    return domainSpecificMacroNames[componentName]
  }

  const leafName = componentName.includes('/')
    ? componentName.slice(componentName.lastIndexOf('/') + 1)
    : componentName

  return kebabCaseToCamelCase(`moj-${leafName}`)
}

export { componentNameToMacroName }
