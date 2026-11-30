# RepoPRobe Dashboard

**Real-time conflict awareness for GitHub Pull Requests.**

RepoPRobe helps development teams identify potentially overlapping changes across pull requests before they become merge-time problems.

The RepoPRobe Dashboard provides a centralized interface to monitor tracked repositories, review potential conflicts, inspect affected code blocks, and manage pull request tracking.

## Features

- **Repository Overview** — View repositories connected to RepoPRobe.
- **Pull Request Tracking** — Monitor tracked pull requests and their processing status.
- **Conflict Detection Results** — View potential overlaps between pull requests.
- **Conflict Visualization** — Inspect affected pull requests, files, and code blocks.
- **Activity Logs** — Review relevant RepoPRobe activities.
- **Pull Request Management** — Perform available tracking and reprocessing actions.
- **GitHub Authentication** — Access the dashboard through GitHub authentication.

## How It Works

1. Install the RepoPRobe GitHub App on your repositories.
2. RepoPRobe receives relevant GitHub events and tracks pull requests.
3. The backend processes pull request file changes.
4. Potentially overlapping changes are identified.
5. View conflict information and related activity through the dashboard.

## Tech Stack

- Frontend: Web application
- Backend: RepoPRobe Server
- Authentication: GitHub OAuth
- Data storage: MongoDB

## Getting Started

### Prerequisites

- Node.js
- npm
- A GitHub OAuth application configured for local development
- Access to a running RepoPRobe Server instance

### Environment Configuration

Refer to `.env.example` for the required environment variables. Configure the GitHub OAuth credentials and backend API URL before running the application.

## Related Repository

- **RepoPRobe Server:** Backend services responsible for GitHub integrations, pull request processing, conflict detection, and data management.

## Links

- GitHub Organization: https://github.com/RepoPRobe
- GitHub App: https://github.com/apps/repoprobe
- Dashboard: https://repoprobe.vercel.app

## License

This project is licensed under the [MIT License](../../LICENSE).