# tokyomap-front

<img alt="GitHub top language" src="https://img.shields.io/github/languages/top/xyzsince2014/tokyomap-front">
<img alt="GitHub tag (latest by date)" src="https://img.shields.io/github/v/tag/xyzsince2014/tokyomap-front">

## Abstract for the applicaiton

<p>A web mapping service which tracks locations of users in the Greater Tokyo Area.</p>
<p>You can see it's demo <strong><a href="https://imgur.com/gallery/3tVWKBd">here</a></strong>.</p>


## Prerequisites

| Tool | Used for | Install |
|---|---|---|
| [fnm](https://github.com/Schniz/fnm) | Node.js, in the version set in `.nvmrc` | `brew install fnm` |
| [pnpm](https://pnpm.io) | Packages and scripts | `brew install pnpm` |
| [AWS CLI](https://aws.amazon.com/cli/) | Deploying to S3 and CF | `brew install awscli` |
| [Claude Code](https://code.claude.com/docs) | `/fe-issue` | `brew install --cask claude-code`, or the Claude desktop app |
| [GitHub CLI](https://cli.github.com) | `/fe-issue`: reading issues and opening PRs | `brew install gh` |
| [Google Chrome](https://www.google.com/chrome/) | `/fe-issue`: checking the UI | `brew install --cask google-chrome` |

Then set them up once, in this directory:

```bash
# add `eval "$(fnm env --use-on-cd)"` to ~/.zshrc first, and restart the shell
fnm install

# configure PNPM_HOME, and add it to ~/.zshrc
pnpm setup

# sign in to GitHub
gh auth login
```

Deploying also needs AWS credentials for the S3 bucket and CF.

## How to dev

```bash
# install node modules
pnpm install

# run dev server
pnpm start

# push to S3 bucket
./scripts/deploy-dev.sh
```

## How to dev with Claude Code

Claude Code can take a GitHub issue from implementation to a PR and a deploy to S3.

| File | Role |
|---|---|
| `CLAUDE.md` | Project rules: commands, architecture, conventions |
| `.claude/settings.json` | What Claude may run: allow, ask or deny |
| `.claude/settings.local.json` | Personal settings in , which is not committed. |
| `.mcp.json` | Extra tools |
| `.claude/skills/fe-issue/SKILL.md` | Steps of the `/fe-issue` command |

### Usage

1. Write a GitHub issue.
2. Commit or stash local changes, and start tokyomap-bff if the change needs it.
3. Run `claude` in this directory, or open it in the Code tab of the Claude desktop app.
   Approve the `playwright` MCP server the first time.
4. Run `/fe-issue <issue-number>`. Claude then:
   1. creates `feature/issue-<issue-number>` from `develop`
   2. implements the issue, and runs lint, type check, tests and build
   3. checks the UI in the browser with `pnpm start`
   4. opens a PR against `develop`
   5. builds and deploys to S3 with `scripts/deploy-dev.sh`
5. Review the PR and merge it. Everything from the merge onwards is done by a human.
