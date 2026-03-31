# Qoder CLI Plugin for Claude Code

This plugin seamlessly integrates the **Qoder CLI** (`qodercli`) directly into **Claude Code**, giving you powerful commands like `/qoder:review` and `/qoder:quest` without leaving the terminal.

By installing this plugin, Claude Code leverages your local Qoder setup, automatically reusing your `QODER_PERSONAL_ACCESS_TOKEN` (or browser session), workspace contexts, and `AGENTS.md` memories. No extra tokens, no double-authentication, and no spin-up delays!

## Features

- **Zero-Friction Setup**: One command to install the plugin, another to automatically download the Qoder CLI and check your auth.
- **Deep Code Reviews**: Utilize Qoder's advanced local git diff review system via `/qoder:review`.
- **Adversarial Reviews**: Get a strict, security-focused review using `/qoder:adversarial-review`.
- **Task Delegation**: Hand off complex refactoring or feature implementation to Qoder via `/qoder:quest`.
- **Review-Gate**: Automatically ensures generated code passes a Qoder `/review` before allowing you to apply it.

## Installation

Run this inside your Claude Code session:

```bash
/plugin marketplace add QoderAI/qoder-plugin-cc
/plugin install qoder
/reload-plugins
```

*(Note: Currently `marketplace add` would expect a GitHub repository like `yourname/qoder-cli-cc`. Modify accordingly)*

## Setup

After installing the plugin, simply run:

```bash
/qoder:setup
```

This command will:
1. Check if `qodercli` is installed globally. If not, it runs `npm install -g @qoder-ai/qodercli` for you.
2. Verify that your `QODER_PERSONAL_ACCESS_TOKEN` environment variable is available. If it isn't, the plugin will provide you with the link to retrieve it: [https://qoder.com/account/integrations](https://qoder.com/account/integrations). Alternatively, running commands for the first time will trigger browser authentication.

## Commands

- `/qoder:review` - Performs a context-aware code review of your local git changes using the official Qoder `/review`.
- `/qoder:adversarial-review` - Performs an adversarial review, focusing on security vulnerabilities, potential bugs, and edge cases.
- `/qoder:quest "<task description>"` - Delegates a specification-driven task to the Qoder Agent.
- `/qoder:status` - Retrieves the status of your Qoder CLI tasks.
- `/qoder:resume` - Resumes a paused Qoder CLI task.
- `/qoder:cancel` - Cancels the current Qoder CLI task.

## Review-Gate

This plugin includes a `PostToolUse` hook in its configuration. When Claude Code executes tools matching the pattern `.*review.*`, it will automatically trigger `qodercli -p '/review'` to enforce code quality locally.

## Development

To build the plugin locally:

```bash
cd qoder-cli-cc
npm install
npm run build
```
