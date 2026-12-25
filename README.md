# AI Terminal Agent

An AI coding agent for your terminal, built with TypeScript and the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview). It can read, search, and edit files, run commands, and answer questions about the project you run it in.

This is a learning project that explores the Agent SDK through a Cursor-like CLI.

## Features

- **Interactive chat** that keeps context across turns
- **One-shot prompts** for single tasks
- **Three modes**: `agent`, `ask`, and `plan`
- **Slash commands** to switch modes and inspect context usage
- **Terminal-friendly output**: rendered Markdown, tool activity, turn count, and cost

## Requirements

- Node.js 22.13 or later (on Node 23, 23.5 or later)
- [pnpm](https://pnpm.io)
- An [Anthropic API key](https://platform.claude.com/)

## Setup

```bash
git clone https://github.com/suryathink/ai-terminal-agent.git
cd ai-terminal-agent
pnpm install
```

Create a `.env` file in the project root:

```bash
ANTHROPIC_API_KEY=your-api-key
```

Then start the guided flow, which checks your environment and lets you pick a mode:

```bash
pnpm dev wakeup
```

## Usage

| Command | Description |
| --- | --- |
| `pnpm dev wakeup` | Show the banner, check the environment, pick a mode, and start chatting |
| `pnpm dev chat` | Start a chat session in `agent` mode |
| `pnpm dev talk "<prompt>"` | Send a single prompt in `agent` mode |
| `pnpm dev doctor` | Check the Node.js version and API key |
| `pnpm dev banner` | Show the welcome banner |
| `pnpm dev hello` | Print a greeting |

`chat` accepts `-m, --mode <mode>` and `-v, --verbose`:

```bash
pnpm dev chat --mode ask
pnpm dev talk "Summarize what this project does"
```

To run the compiled version:

```bash
pnpm build
pnpm start chat
```

### Modes

| Mode | What it does | Allowed tools |
| --- | --- | --- |
| `agent` | Reads, edits, and runs commands | Read, Edit, Write, Bash, Glob, Grep |
| `ask` | Answers questions without changing files | Read, Glob, Grep, WebSearch, WebFetch |
| `plan` | Explores and proposes a plan | Read, Glob, Grep, WebSearch, WebFetch |

> [!WARNING]
> `agent` mode edits files and runs shell commands **without asking for confirmation**. Use it in a project under version control.

### Slash commands

Available during a chat session:

| Command | Description |
| --- | --- |
| `/mode agent\|ask\|plan` | Switch permission mode |
| `/context` | Show context window usage |
| `/help` | List slash commands |
| `/exit` | End the session |

> [!NOTE]
> `/mode` changes the permission mode, but the tool lists are fixed when the session starts. A session started in `agent` mode keeps its pre-approved edit and shell tools after `/mode ask`, and one started in `ask` or `plan` can't edit files after `/mode agent`. To get a mode's exact tools, start a new session with `--mode`.

### Limits

Each session or one-shot prompt is configured with a maximum of 25 turns and a $1.00 budget. Change these in `BASE_OPTIONS` in `src/agent/modes.ts`.

## Project structure

```text
src/
├── index.ts      # Entry point
├── cli.ts        # Command definitions
├── agent/        # SDK sessions, modes, input queue, and message handling
├── commands/     # Interactive chat and wakeup flows
├── config/       # Environment checks and constants
└── ui/           # Banner, colors, and spinner
```

## License

ISC
