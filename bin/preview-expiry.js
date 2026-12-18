const { execFileSync } = require('child_process')
const { appendFileSync } = require('fs')

const activeLabel = 'preview: active 👀'
const requestLabel = 'preview: request'
const expiryDays = 6

/**
 * Determine whether an open, active preview has been inactive for six days.
 * The newest commit or preview label timestamp resets the timer. Missing or
 * invalid activity history prevents cleanup.
 *
 * @param {{state: string, labels: {name: string}[]}} pull - Pull request metadata
 * @param {{commit: {author: {date: string}, committer: {date: string}}}} commit - Head commit metadata
 * @param {{event: string, label?: {name: string}, created_at: string}[]} events - Issue label history
 * @param {number} [now] - Current time in milliseconds since the Unix epoch
 * @returns {boolean} Whether the preview is eligible for cleanup
 */
function isExpired(pull, commit, events, now = Date.now()) {
  if (
    pull.state !== 'open' ||
    !pull.labels.some((label) => label.name === activeLabel)
  ) {
    return false
  }

  const dates = [
    commit.commit.author.date,
    commit.commit.committer.date,
    ...events
      .filter(
        (event) =>
          event.event === 'labeled' &&
          [requestLabel, activeLabel].includes(event.label?.name)
      )
      .map((event) => event.created_at)
  ]
  const timestamps = dates.map((date) => Date.parse(date))
  // Fail closed when GitHub has not supplied a usable preview history.
  if (timestamps.some(Number.isNaN) || timestamps.length === 2) {
    return false
  }
  return now - Math.max(...timestamps) >= expiryDays * 24 * 60 * 60 * 1000
}

/**
 * Read GitHub REST API data using the authenticated GitHub CLI.
 *
 * @param {string} endpoint - Repository API endpoint, including query parameters
 * @param {boolean} [paginate] - Fetch and flatten all pages of array results
 * @returns {any} Parsed response, or flattened results when paginating
 */
function api(endpoint, paginate = false) {
  const args = ['api', endpoint]
  if (paginate) args.push('--paginate', '--slurp')
  const result = JSON.parse(
    execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  )
  return paginate ? result.flat() : result
}

/**
 * Check expiry using fresh PR metadata, its head commit and complete label history.
 *
 * @param {string} repository - Repository in owner/name format
 * @param {string | number} number - Pull request number
 * @returns {boolean} Whether the preview is still eligible for cleanup
 */
function checkPreview(repository, number) {
  const pull = api(`repos/${repository}/pulls/${number}`)
  if (
    pull.state !== 'open' ||
    !pull.labels.some((label) => label.name === activeLabel)
  ) {
    return false
  }
  const commit = api(`repos/${repository}/commits/${pull.head.sha}`)
  const events = api(
    `repos/${repository}/issues/${number}/events?per_page=100`,
    true
  )
  return isExpired(pull, commit, events)
}

/**
 * Write expired PR numbers to GITHUB_OUTPUT, or recheck PR_NUMBER in check mode.
 * Requires GITHUB_REPOSITORY and GitHub CLI authentication through GH_TOKEN.
 *
 * @returns {void}
 */
function main() {
  const repository = process.env.GITHUB_REPOSITORY
  if (!repository) throw new Error('GITHUB_REPOSITORY is required')

  if (process.argv[2] === 'check') {
    const number = process.env.PR_NUMBER
    if (!/^[1-9]\d*$/.test(number || '')) {
      throw new Error('PR_NUMBER must be a positive integer')
    }
    const expired = checkPreview(repository, number)
    appendFileSync(process.env.GITHUB_OUTPUT, `expired=${expired}\n`)
    return
  }

  const pulls = api(`repos/${repository}/pulls?state=open&per_page=100`, true)
  const numbers = pulls
    .filter((pull) => pull.labels.some((label) => label.name === activeLabel))
    .filter((pull) => checkPreview(repository, pull.number))
    .map((pull) => pull.number)
  appendFileSync(process.env.GITHUB_OUTPUT, `prs=${JSON.stringify(numbers)}\n`)
  console.log(`Expired previews: ${numbers.join(', ') || 'none'}`)
}

if (require.main === module) main()

module.exports = { isExpired }
