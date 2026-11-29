# Privacy Policy

**Effective date:** November 29, 2026

RepoPRobe is an independently developed GitHub App operated by [@ishan3450](https://github.com/ishan3450). This policy explains how RepoPRobe collects, stores, uses, and handles information.

## Information from GitHub

When you sign in or install RepoPRobe, it may receive:

- Your GitHub account ID, username, name, avatar, and public profile URL.
- OAuth access and refresh tokens and their expiry times.
- GitHub App installation details and information about the owner and installer.
- Repository names, IDs, installation status, and repository permissions.
- Pull request metadata, including titles, numbers, states, branches, commit IDs, authors, assignees, labels, and dates.
- Pull request file names, statuses, patch hunks, and added or removed line content.

RepoPRobe can access private repository content only when the GitHub App installation is authorized to do so.

Repository and pull request information is obtained from GitHub. It may become outdated or change as repositories and pull requests are updated.

## How information is stored and used

RepoPRobe stores GitHub account and installation information, pull request metadata, file patches, potential conflict records, repository settings, support submissions, and activity logs in MongoDB.

OAuth access and refresh tokens are stored in encrypted form.

BullMQ uses Redis Cloud to manage background jobs. Support screenshots are uploaded to Cloudinary. The frontend is hosted on Vercel, and the server and worker processes run on Render. UptimeRobot monitors service availability.

The information is used to:

- Authenticate users and maintain dashboard access.
- Track authorized repositories and pull requests.
- Process pull request file changes and detect potentially overlapping changes.
- Display conflicts and activity in the dashboard.
- Post RepoPRobe comments or reactions on GitHub pull requests.
- Review and respond to support requests.

RepoPRobe does not intentionally use repository or pull request content for advertising.

## Third-party providers

RepoPRobe relies on the following third-party services:

- **GitHub:** Authentication, App installations, repository access, and pull request interactions.
- **MongoDB Atlas:** Storage of application data.
- **Redis Cloud:** Background job management.
- **Render:** Backend server and worker hosting.
- **Vercel:** Frontend hosting.
- **Cloudinary:** Storage and delivery of support screenshots.
- **UptimeRobot:** Service availability monitoring.

These providers process information as necessary to deliver their respective services. The information handled by each provider depends on its role in operating RepoPRobe.

Their own privacy policies and data handling practices also apply to information they process.

## Retention and deletion

RepoPRobe does not currently implement a general automatic retention period for all data.

When a GitHub App installation is deleted or a repository is removed, RepoPRobe queues cleanup that deletes associated installation, repository, pull request, file, conflict, configuration, and activity records.

Other cleanup behaviour includes:

- **Closed pull requests:** Their file and conflict data are deleted.
- **Merged pull requests:** Their metadata is retained, but stored file and conflict data are deleted.
- **Untracked pull requests:** Their metadata is retained, but stored file and conflict data are deleted.
- **Suspended installations:** Their records remain stored and are marked as suspended.
- **Draft pull requests:** Converting a pull request to draft does not automatically delete its existing record.

Completed BullMQ jobs are configured for removal. Waiting, active, retrying, or delayed jobs may remain until processing completes.

MongoDB backups, Redis persistence, provider logs, and Cloudinary asset retention are managed by the respective providers and are not covered by a complete RepoPRobe-level deletion schedule.

Support submissions and their Cloudinary images do not currently have an implemented automatic deletion mechanism or user-facing deletion endpoint.

For privacy questions or deletion requests, contact **jaganiishan3450@duck.com**. RepoPRobe may need to verify that a request comes from the relevant account or installation owner before acting on it.

## Security

RepoPRobe uses GitHub OAuth, signed API sessions, webhook signature verification, encrypted storage of GitHub tokens, bearer authentication, and hosted-database protections.

These measures are intended to reduce security risks, but no system can guarantee complete security. Users should also ensure that their GitHub account and connected applications remain secure.

## Changes to this policy

This policy may be updated as RepoPRobe evolves. The effective date at the top will be updated when significant changes are made.
