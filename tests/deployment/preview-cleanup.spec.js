const { execFileSync } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')

const yaml = require('js-yaml')

const { shouldCleanup } = require('../../bin/preview-cleanup')

const active = 'preview: active 👀'
const request = 'preview: request'
const pull = (labels = [], state = 'open') => ({
  state,
  labels: labels.map((name) => ({ name }))
})
const event = (action, name) => ({ event: action, label: { name } })

describe('preview cleanup eligibility', () => {
  test.each([[[]], [['preview: contributions']]])(
    'cleans up after removing the active label, regardless of contributions: %j',
    (labels) => {
      expect(shouldCleanup('unlabeled', pull(labels), [])).toBe(true)
    }
  )

  test('does not delete a preview whose active label was restored', () => {
    expect(shouldCleanup('unlabeled', pull([active]), [])).toBe(false)
  })

  test('an older pending request does not prevent teardown', () => {
    expect(
      shouldCleanup('unlabeled', pull([request]), [
        event('labeled', request),
        event('unlabeled', active)
      ])
    ).toBe(true)
  })

  test('a newer request prevents a delayed teardown', () => {
    expect(
      shouldCleanup('unlabeled', pull([request]), [
        event('unlabeled', active),
        event('labeled', request)
      ])
    ).toBe(false)
  })

  test('missing history does not delete a pending requested preview', () => {
    expect(shouldCleanup('unlabeled', pull([request]), [])).toBe(false)
  })

  test('cleans up a closed PR, but not a PR that has since reopened', () => {
    expect(shouldCleanup('closed', pull([active], 'closed'), [])).toBe(true)
    expect(shouldCleanup('closed', pull([active]), [])).toBe(false)
  })

  test('ignores unrelated event actions', () => {
    expect(shouldCleanup('labeled', pull(), [])).toBe(false)
  })
})

describe('preview cleanup resources', () => {
  let directory

  afterEach(() => {
    fs.rmSync(directory, { recursive: true, force: true })
  })

  test('deletes both preview modes and tolerates missing resources', () => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'moj-preview-cleanup-'))
    const log = path.join(directory, 'commands.log')
    fs.writeFileSync(
      path.join(directory, 'kubectl'),
      '#!/bin/sh\nprintf "%s\\n" "$*" >> "$COMMAND_LOG"\n',
      { mode: 0o755 }
    )
    const workflow = yaml.load(
      fs.readFileSync(
        path.resolve(
          __dirname,
          '../../.github/workflows/branch-preview-cleanup.yml'
        ),
        'utf8'
      )
    )
    const step = workflow.jobs['cleanup-preview'].steps.find((step) =>
      step.run?.includes('kubectl delete')
    )
    execFileSync('bash', ['-c', step.run], {
      cwd: directory,
      env: {
        ...process.env,
        PATH: `${directory}:${process.env.PATH}`,
        COMMAND_LOG: log,
        SHOULD_CLEANUP: 'true',
        PR_NUMBER: '123',
        KUBE_NAMESPACE: 'moj-frontend',
        KUBE_CLUSTER: 'cluster',
        KUBE_CERT: 'certificate',
        KUBE_TOKEN: 'token'
      }
    })
    const deletes = fs
      .readFileSync(log, 'utf8')
      .trim()
      .split('\n')
      .filter((line) => line.startsWith('delete '))
    expect(deletes).toEqual([
      'delete deployment moj-frontend-pr-123 -n moj-frontend --ignore-not-found',
      'delete service moj-frontend-service-pr-123 -n moj-frontend --ignore-not-found',
      'delete service express-app-pr-123 -n moj-frontend --ignore-not-found',
      'delete ingress moj-frontend-ingress-pr-123 -n moj-frontend --ignore-not-found'
    ])
  })
})
