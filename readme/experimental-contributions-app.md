# Experimental contributions app

The experimental contributions app is an Express application that collects
proposals for experimental components, patterns and pages. It is served by the
same process as the MOJ Frontend documentation site.

The app is intended as a guided submission workflow rather than a general
content-management system. In normal use, contributors verify an MOJ email
address, complete the journey, check their answers and submit the information.
A successful submission creates a branch and pull request, creates a review
issue and sends email notifications.

The main route is:

```text
/contribute/add-new-component
```

## Purpose and scope

The app collects:

- a component name, overview and intended use;
- an optional image;
- external accessibility audit, internal review and assistive technology
  findings;
- optional code blocks;
- an optional Figma link;
- the contributor's name and team;
- a preference for whether their name and team may be displayed on the
  generated component page.

It does not publish submissions directly. Submission data is used to generate
documentation and code examples, then passed to GitHub through the configured
repository credentials.

## Run it locally

Follow [Running locally](how-to/run-locally.md) to install the repository
dependencies and Node.js version.

Start the full development stack:

```shell
npm run start
```

Open:

```text
http://localhost:3001/contribute/add-new-component/start
```

The development app loads `app/.env.development`. Development and test
environments use an in-memory Redis client, so Redis does not need to be
running locally.

To exercise the form quickly with placeholder answers, set
`DEV_DUMMY_DATA=true` in `app/.env.development`. When the component details
page is reached, the development-only route loads the data from
`app/helpers/mockSessionData/sessionData.js`.

To bypass email verification locally, set both:

```dotenv
SKIP_VERIFICATION=true
DEV_VERIFIED_EMAIL=your.name@justice.gov.uk
```

These settings are development-only. `SKIP_VERIFICATION=true` is forbidden when
the app starts in staging or production.

## Environment variables

The app loads `app/.env.<ENV>` based on `ENV`, with development used when
`ENV` is not set. `app/app.js` validates required variables and dangerous
environment combinations during startup.

Keep real credentials out of source control and use the platform's secret
configuration for deployed environments.

### Common variables

| Variable | Purpose |
| --- | --- |
| `ENV` | Runtime environment: `development`, `test`, `staging` or `production`. |
| `SESSION_SECRET` | Signs and secures session and CSRF data. |
| `APP_URL` | Public base URL used in verification links. |
| `APP_PORT` | Express listening port. |
| `GITHUB_API_URL` | GitHub API base URL, normally `https://api.github.com`. |
| `GITHUB_API_TOKEN` | GitHub API credential used to create branches, files and pull requests. |
| `GITHUB_REPO_OWNER` | Repository owner. |
| `GITHUB_REPO_NAME` | Repository name. |
| `NOTIFY_TOKEN` | GOV.UK Notify API credential. |

The development and test environment files also include optional Notify template
IDs and the internal notification recipient. Template IDs are separate from
the Notify API credential.

### Staging and production variables

Staging and production require all common and integration variables, plus:

| Variable | Purpose |
| --- | --- |
| `REDIS_URL` | Redis host used for sessions and uploaded-file storage. |
| `REDIS_AUTH_TOKEN` | Redis password. It is optional only when no authentication is configured. |
| `SENTRY_DSN` | Sentry event destination. |
| `VIRUS_SCAN_HOST` or `VIRUS_SCAN_SOCKET` | ClamAV connection endpoint. |

Staging and production also require Redis-backed sessions and enable virus
scanning by default. Configure `VIRUS_SCAN_PORT`, `VIRUS_SCAN_TIMEOUT_MS`,
`VIRUS_SCAN_RETRIES` and `VIRUS_SCAN_RETRY_DELAY_MS` as needed.

Set `VIRUS_SCAN_ENABLED=false` only for a deliberate local or test exception.

## Application structure

| Path | Responsibility |
| --- | --- |
| `app/app.js` | Express setup, sessions, security middleware, Nunjucks and static files. |
| `app/config.js` | Page definitions, conditional fields, limits, upload types and submission settings. |
| `app/routes/add-component.js` | Contribution route handlers and submission sequence. |
| `app/schema/` | Joi schemas and schema lookup used by form validation. |
| `app/helpers/` | Navigation, session answers, file metadata and text formatting helpers. |
| `app/middleware/` | CSRF, session state, uploads, virus scanning, GitHub API and notifications. |
| `app/views/` | Shared layout templates and the contribution form pages. |
| `app/tests/e2e/` | Playwright end-to-end tests and page objects. |

Nunjucks templates load from `app/views`, `src/` and the GOV.UK Frontend
package. The app serves built assets from `public/`.

## Journey and navigation

The journey is derived from `COMPONENT_FORM_PAGES` in `app/config.js`. Each
entry defines its title, fields, check-your-answers behaviour and optional
conditional requirements.

Examples of conditional pages:

- external audit details are shown only when external auditing was answered
  with `yes`;
- internal audit details are shown only when an internal review was answered
  with `yes`;
- assistive technology details are shown only when that testing was answered
  with `yes`;
- code details are shown only when component code was answered with `yes`;
- Figma details are shown only when a Figma link was provided.

`app/helpers/form-pages.js` builds the active page list from session answers.
`app/helpers/page-navigation.js` calculates next and previous URLs, including
subpages used for repeatable code and audit entries.

There is no separate route configuration for every form page. The generic
`/:page` and `/:page/:subpage` handlers in
`app/routes/add-component.js` render and validate pages based on configuration.

## Session and security behaviour

The app:

- uses an HTTP-only session cookie;
- uses two CSRF mechanisms, including a signed one-hour start-page token;
- validates allowed email domains before verification;
- allows 24-hour sessions;
- stores uploaded file buffers in Redis when Redis is configured;
- prevents the email address and verification fields from being submitted as
  generated GitHub content;
- limits component images to 10 MB;
- sanitises form input while retaining component code for its dedicated
  allowed-key handling;
- applies Helmet and rate limiting in staging and production;
- initialises Sentry outside development and test environments.

Development and test mode use in-memory sessions and use a mock Redis client.
Staging and production use `connect-redis` with the shared Redis client.

Uploaded files are filtered by MIME type, then validated again by file
signature, size and virus scan middleware. ClamAV must be available when virus
scanning is enabled.

Do not add secrets or personal data to the mock session data or test fixtures.

## Submission processing

For a submission, the app processes the session in this order:

1. `getRawSessionText` captures the raw answers for fallback email delivery.
2. `getDetailsForPrEmail` records the contributor and component details.
3. `processPersonalData` applies the contributor's sharing choices.
4. `generateSubmissionRef` creates a timestamp-based reference.
5. `processSubmissionFiles` retrieves uploaded files from Redis.
6. `buildComponentPage` creates the five component documentation views:
   index, overview, designs, accessibility and code.
7. `processSubmissionData` assembles documentation, data and code files.
8. `pushToGitHub` creates a branch and writes the generated files.
9. `createPullRequest` opens the pull request and applies labels.
10. `createReviewIssue` creates the review issue from the repository issue
    template.
11. Notify sends PR and success emails.

If GitHub or notification processing fails after the answers are prepared,
the app attempts to send the raw session text and generated Markdown to the
internal submissions email address.

The generated outputs are:

- `docs/components/<component-slug>/index.md`;
- `docs/components/<component-slug>/_overview.md`;
- `docs/components/<component-slug>/_designs.md`;
- `docs/components/<component-slug>/_accessibility.md`;
- `docs/components/<component-slug>/_code.md`;
- `docs/components/<component-slug>/<component-slug>.11tydata.js`;
- uploaded files under `docs/assets/images/<submission-ref>/`;
- code blocks under `submissions/<submission-ref>/code/`.

## Development-only markdown preview

In development, the check-your-answers page includes a link to
`/generate-markdown`.

This route uses the current session, or loads dummy session data when
`DEV_DUMMY_DATA=true`, then writes generated Markdown directly to
`docs/components/`. It then redirects to the preview route for the component.

Use this route for a fast visual preview. It does not create a GitHub branch,
pull request or review issue.

## Testing

Start all relevant test coverage with:

```shell
npm test
```

Run helper and middleware unit tests directly:

```shell
npm run test:helpers
npm run test:middleware
```

Run the Playwright app suite:

```shell
npm run test:e2e
```

Run one experimental contribution test file:

```shell
npm run test:e2e -- app/tests/e2e/02.component-details.spec.js
```

The Playwright configuration:

- loads `app/.env.test`;
- starts `npm run start:e2e` on port 3003 by default;
- creates a shared browser session from `01.start.spec.js`;
- runs the experimental contribution browser project.

Add page objects under `app/tests/e2e/pages/` and keep test file setup aligned
with the journey stages.

## Making changes

Add or change a page by updating both:

1. `COMPONENT_FORM_PAGES` in `app/config.js`;
2. the matching Joi schema in `app/schema/`.

Add the matching Nunjucks view under `app/views/community/pages/` and add or
update tests for the expected active pages and navigation.

When changing submission output, check:

- `app/middleware/generate-documentation.js`;
- `app/middleware/process-submission-data.js`;
- `app/helpers/get-pr-title-and-description.js`;
- the GitHub issue template under `.github/ISSUE_TEMPLATE/`.

Run the smallest relevant helper, middleware or Playwright test first, then
run:

```shell
npm run lint
```
