---
title: "How to Administrate Servers with Codex and ssh-mcp"
seoTitle: "Manage servers with Codex and ssh-mcp"
description: "Connect Codex to remote servers over SSH with ssh-mcp: install it, add it as an MCP server, manage several hosts in config.toml and guide it with AGENTS.md."
date: "2026-01-21"
lang: "en"
slug: "administrate-servers-codex-ssh-mcp"
type: "articulo"
tags: ["AI", "MCP", "SSH", "Codex"]
originalUrl: "https://medium.com/@pedrofm/how-to-administrate-servers-with-codex-and-ssh-mcp-953fed55d0ab"
cover: "/assets/blog/administrate-servers-codex-ssh-mcp/1.webp"
coverAlt: "Illustration titled Manage servers with Codex & SSH-MCP: a robot gives a thumbs up next to a terminal shield, a server rack and the Docker whale"
translations: {}
---

Managing remote servers is part of my weekly routine. And I usually get help from AI, but copying and pasting comands and then having to explain to the AI want went wrong or what my system currently has was starting to get painful.

That’s when I found [**ssh-mcp**](https://github.com/tufantunc/ssh-mcp/), a tool that plugs into the **Model Context Protocol (MCP)** and lets an LLM interact with a remote machine through SSH.

## What Are MCP and ssh-mcp?

### MCP in one sentence

**MCP (Model Context Protocol)** is a way for LLMs (like ChatGPT/Codex) talk with other tools, in this case with a ssh server.

### What ssh-mcp does

[ssh-mcp](https://github.com/tufantunc/ssh-mcp/) is an MCP server that connects to a remote machine via **SSH**

So the flow becomes:

> **_Codex ↔ MCP (ssh-mcp) ↔ Remote Server via SSH_**

## Prerequisites

I did all of this on **Fedora 43**, but any OS that has **Node.js** and **npx** available should work fine.

You’ll need:

-   Node.js (with npx available)
-   SSH access to the target server(s)
-   Codex installed and working

## Step 1 — Install and Test ssh-mcp

We’ll first make sure npx is available and that ssh-mcp can run correctly.

### 1\. Check that npx is installed

```bash
npx --version
```

If this fails, install Node.js from the official documentation for your platform and ensure npx is available.

### 2\. Run ssh-mcp via npx

Once npx is working, you can start ssh-mcp like this:

```bash
npx -y ssh-mcp -- \
  --host=127.0.0.1 \
  --port=3359 \
  --user=admin \
  --timeout=60000 \
  --maxChars=1000 \
  --password=admin \
  --suPassword=admin
```

If everything works, you should see something like:

```text
SSH MCP Server running on stdio
```

#### What those flags mean (quick reference)

-   \--host – the SSH host (e.g., 127.0.0.1, or a remote IP)
-   \--port – SSH port (usually 22, custom in examples)
-   \--user – SSH username
-   \--password – SSH password (if using password auth)
-   \--suPassword / --sudoPassword – password for privilege escalation, if needed
-   \--timeout – how long to wait for a command before timing out (ms)
-   \--maxChars – max characters returned from the command

> _⚠️_ **_Security note_**_: Passing passwords on the command line is convenient for demos but not ideal for production. Prefer SSH keys and safer secrets handling when you harden this setup._

## Step 2 — Hook ssh-mcp into Codex

Now that ssh-mcp runs, we want Codex to see it as an MCP tool.

### 1\. Make sure Codex is installed

If you don’t have Codex installed, go to the official OpenAI page or docs and follow the setup instructions. Once done, you should be able to use the codex CLI.

### 2\. Add the MCP tool to Codex

Use the following command pattern:

```bash
codex mcp add $TOOL_NAME $COMMAND_TO_RUN
```

For example, to add a tool called ssh-prod that connects to a server:

```bash
codex mcp add ssh-prod npx -y ssh-mcp -- \
  --host=127.0.0.1 \
  --port=2222 \
  --user=admin \
  --timeout=60000 \
  --maxChars=1000 \
  --password=admin \
  --suPassword=admin
```

What this does:

-   Registers a new MCP server named **ssh-prod** in Codex
-   Tells Codex: _“When I use the MCP server_ _ssh-prod, run this exact_ _npx ssh-mcp ... command.”_

From Codex’s perspective, ssh-prod is now a callable MCP server backed by ssh-mcp.

## Step 3 — Manage Multiple Servers via config.toml

You _could_ keep adding or modifying MCP servers via CLI commands, but I find editing the config file more convenient — especially if you manage several servers.

### 1\. Locate the Codex config

The Codex MCP configuration lives in:

```text
~/.codex/config.toml
```

Open this file in your editor of choice.

### 2\. Configure an MCP server entry

You can add (or edit) entries like this:

```toml
[mcp_servers.ssh-prod]
command = "npx"
args = [
  "-y",
  "ssh-mcp",
  "--",
  "--host=127.0.0.1",
  "--port=2222",
  "--user=admin",
  "--timeout=120000",
  "--maxChars=none",
  "--password=admin",
  "--suPassword=admin",
  "--sudoPassword=admin"
]
```

#### A few things to note:

-   mcp\_servers.ssh-prod
-   ssh-prod: The MCP server name Codex will use.
-   command:The executable we call (npx in this case).
-   args:The entire command line broken into an array of arguments.

You can duplicate this block and adjust for:

-   Different hosts (e.g., --host=my-prod-server.com)
-   Different ports (e.g., --port=22, --port=2200)
-   Different users (e.g., --user=root, --user=deploy)
-   Different timeouts and maxChars for heavy / light tasks

## Step 4— Improve Your Workflow with AGENTS.md

You can now create an AGENTS.md file in the same folder where you are running Codex.  
This file is used to explain to Codex:

-   What you want it to do
-   How it should perform tasks and commands
-   Which tools and outputs it should prefer

This is a example AGENTS.md file I use for testing on labs:

```markdown
## Role

You are an **AI Linux System Administrator** focused on **lab environments**.

## Enviroment

- **Task**: read the TASK.md to get more insight into the task
- **MCP tools**: ssh-ldap (the server you must run commands in)
- **Output to**: create and or edit files in the currend directory (codex directory not in remote server)

---

## Core Rule (Most Important)

> Before starting the task check online documentation in how to do it, be sure the documentation is up to date and is valid for the current OS version and is compatible with the installed programs.
> If you are not sure to what command to run check online documentation for more insight. Take in consideration OS version, installed programs, running services and current configuration.
> Only run commands on the remote servers (check MCP tools)

> **EVERY COMMAND EXECUTED MUST BE JOURNALED**

This includes:
- The command itself
- The full output (or error)
```
