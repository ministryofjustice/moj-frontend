const { execFileSync } = require('child_process')
const { appendFileSync, readFileSync } = require('fs')

const activeLabel = 'preview: active 👀'
const requestLabel = 'preview: request'

/**
 * Recheck a cleanup event against current labels so a delayed cleanup does not
 * delete a preview that has since been restored or requested again.
 *
 * @param {string} action - Pull request event action
 * @param {{state: string, labels: {name: string}[]}} pull - Current PR metadata
 * @param {{event: string, label?: {name: string}}[]} events - Chronological issue events
 * @returns {boolean} Whether cleanup should proceed
 */
function shouldCleanup(action, pull, events) {
  if (action === 'closed') return pull.state === 'closed'
  if (action !== 'unlabeled') return false
  if (pull.labels.some((label) => label.name === activeLabel)) return false
  if (!pull.labels.some((label) => label.name === requestLabel)) return true

  const removal = events.findLastIndex(
    (event) => event.event === 'unlabeled' && event.label?.name === activeLabel
  )
  const request = events.findLastIndex(
    (event) => event.event === 'labeled' && event.label?.name === requestLabel
  )
  return removal >= 0 && request >= 0 && request < removal
}

/**
 * Read current PR state and write the cleanup decision to GITHUB_OUTPUT.
 * The workflow must only invoke this for closing a PR or removing its active label.
 */
function main() {
  const repository = process.env.GITHUB_REPOSITORY
  const number = process.env.PR_NUMBER
  if (!repository || !/^[1-9]\d*$/.test(number || '')) {
    throw new Error('GITHUB_REPOSITORY and a positive PR_NUMBER are required')
  }
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
  const pull = JSON.parse(
    execFileSync('gh', ['api', `repos/${repository}/pulls/${number}`], {
      encoding: 'utf8'
    })
  )
  const events = JSON.parse(
    execFileSync(
      'gh',
      [
        'api',
        `repos/${repository}/issues/${number}/events?per_page=100`,
        '--paginate',
        '--slurp'
      ],
      { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
    )
  ).flat()
  const cleanup = shouldCleanup(event.action, pull, events)
  appendFileSync(process.env.GITHUB_OUTPUT, `cleanup=${cleanup}\n`)
}

if (require.main === module) main()

module.exports = { shouldCleanup }
