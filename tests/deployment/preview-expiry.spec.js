const { isExpired } = require('../../bin/preview-expiry')

const now = Date.parse('2026-12-16T04:23:00Z')
const daysAgo = (days) => new Date(now - days * 86400000).toISOString()
const pull = { state: 'open', labels: [{ name: 'preview: active 👀' }] }
const commit = {
  commit: {
    author: { date: daysAgo(20) },
    committer: { date: daysAgo(10) }
  }
}
const labelEvent = (label, days) => ({
  event: 'labeled',
  label: { name: label },
  created_at: daysAgo(days)
})

describe('preview expiry', () => {
  test('expires at six days when both commit and request are old', () => {
    expect(
      isExpired(pull, commit, [labelEvent('preview: request', 6)], now)
    ).toBe(true)
  })

  test('a fresh request resets the timer even after its label is removed', () => {
    const events = [
      labelEvent('preview: request', 20),
      labelEvent('preview: request', 2),
      { ...labelEvent('preview: request', 2), event: 'unlabeled' }
    ]
    expect(isExpired(pull, commit, events, now)).toBe(false)
  })

  test('a new commit or rebase resets the timer', () => {
    const recentCommit = {
      commit: { ...commit.commit, committer: { date: daysAgo(1) } }
    }
    expect(
      isExpired(pull, recentCommit, [labelEvent('preview: request', 20)], now)
    ).toBe(false)
  })

  test('uses the active label as a fallback for previews without a request event', () => {
    expect(
      isExpired(pull, commit, [labelEvent('preview: active 👀', 1)], now)
    ).toBe(false)
    expect(
      isExpired(pull, commit, [labelEvent('preview: active 👀', 10)], now)
    ).toBe(true)
  })

  test.each([
    { ...pull, state: 'closed' },
    { ...pull, labels: [] }
  ])(
    'ignores PRs that are closed or have no active preview',
    (inactivePull) => {
      expect(
        isExpired(
          inactivePull,
          commit,
          [labelEvent('preview: request', 20)],
          now
        )
      ).toBe(false)
    }
  )

  test('does not delete previews when activity dates are missing or invalid', () => {
    expect(isExpired(pull, commit, [], now)).toBe(false)
    expect(
      isExpired(
        pull,
        commit,
        [{ ...labelEvent('preview: request', 20), created_at: 'invalid' }],
        now
      )
    ).toBe(false)
  })
})
