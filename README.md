# 🚀 OpenCode Configuration

My personal OpenCode AI configuration with multi-provider support, MCP servers, and custom skills.

![OpenCode](https://img.shields.io/badge/OpenCode-AI%20Coding-blue?style=for-the-badge&logo=ai)
![Models](https://img.shields.io/badge/8+-Models-green?style=for-the-badge)
![Security](https://img.shields.io/badge/Gitleaks-Scanning-red?style=for-the-badge)

---

## ✨ Features

### 🔐 Multi-Provider Authentication

| Provider | Models | Auth |
|----------|--------|------|
| **OpenAI (Codex)** | GPT series | OAuth |
| **Z.AI** | GLM (Coding Plan) | API Key |
| **Minimax** | Via OpenRouter BYOD | API Key |

### 🤖 Available Models

#### OpenAI (Codex OAuth)
```
🎯 GPT 5.2 Series
├── gpt-5.2-none/medium/high/xhigh    (272K ctx / 128K out)
├── gpt-5.2-codex-low/medium/high     (272K ctx / 128K out)
└── Reasoning effort: none → xhigh
```

#### Coding Plans (Z.AI + OpenRouter)

| Provider | Plan | Route | Notes |
|----------|------|-------|-------|
| **Z.AI** | GLM Coding Plan | Direct API | OpenRouter BYOK charges API cost, not coding plan |
| **OpenRouter** | Minimax BYOK | Via OpenRouter | Uses Minimax coding plan API key |

> **Why Mixed Setup?** We use OpenRouter BYOK to save on provider setup, allowing both Minimax and GLM through one provider. However, Z.AI's OpenRouter BYOK endpoint points to their API billing (not coding plan), so we use Z.AI directly for GLM models and Minimax via OpenRouter BYOK.

### 🔧 MCP Servers

| Server | Type | Purpose |
|--------|------|---------|
| **Firecrawl** | Remote | Scrape, map, crawl and search through the private Helsinki MCP adapter |
| **Chrome DevTools** | Local | Browser automation with Chromium |

### 🧠 Skills

| Skill | Purpose |
|-------|---------|
| **firecrawl** | Search, scrape, map, and crawl the web with the Firecrawl CLI |
| **firecrawl-developer-index** | Look up library docs, release notes, and public repository issues |
| [**frontend-design**](skills/frontend-design/SKILL.md) | Design and implement responsive interfaces, preserve existing design systems and verify visual and interaction states |
| **github** | GitHub operations, comments and review replies using native T3 tools or `gh` |
| **catch-up** | Read-only briefing on a thread, session, branch or request |
| **modernize** | Assess stale work, then update it when requested |
| **takeover** | Continue an existing implementation while preserving contributor credit |
| **file-pr** | Open or update a GitHub PR or GitLab MR with problem-first wording and verification |
| **review-loop** | Request independent review and recheck blocker fixes while making progress |
| **baby-sit** | Monitor CI and reviews, repair blockers and report readiness or verify an authorized merge |
| **kernel** | Remote browser automation using the Kernel CLI |

The frontend skill adapts [Anthropic's frontend-design](https://github.com/anthropics/claude-plugins-official/tree/c976f697a0dd0ea98e9836908c6954f490674239/plugins/frontend-design) for OpenCode and T3 ([Apache 2.0](skills/frontend-design/LICENSE.txt)). It loads focused references as needed, from a local layout fix to a full redesign.

The two Firecrawl skills are bundled from the [official Firecrawl catalog](https://github.com/firecrawl/skills/tree/62553b444434279dff0954480192c6a59fe2cddc/skills/core).
They use the Firecrawl CLI alongside the configured MCP server. The MCP server
does not expose developer-index search. If your installed CLI lacks `firecrawl
developer`, use `bunx firecrawl-cli@latest developer "<question>"`.

---

### Delivery

`/ship` publishes and monitors until ready. `/ship review` adds independent review before publication. `/ship merge` merges after validation; `/ship merge review` enables both. Only a leading `merge` authorizes merging. For just a PR or MR, ask to **file a PR** or **open an MR**.

Once checks and required reviews pass and there are no security or critical/high/major blockers, the agent merges when authorized or reports **Ready**. Medium/low feedback, nits and a passing `MERGE WITH FIXES` never trigger cleanup or another review. Recurring blockers need a local diagnosis and new evidence or a different approach, not a fixed number of review rounds.

Try “catch me up on this branch”, “modernize this MR”, “take over this thread” or “review loop this change with Sol”. Reviewer selection uses available models, without custom agent files. T3 uses event-driven PR watching; standalone OpenCode uses bounded host checks.

The handoff, review and delivery workflows adapt [TStack at 1b7c50e](https://github.com/t3dotgg/tstack/tree/1b7c50ecfdd85154180fa0282a75a7f635ea451e) ([MIT license](LICENSE.tstack)).

## 📁 Structure

```
~/.config/opencode/
├── opencode.jsonc          # V2 server configuration
├── cli.json                # Global terminal settings and keybinds
├── command/                # Slash commands (V2 also supports this legacy directory)
├── AGENTS.md               # Agent instructions
├── skills/                 # Reusable workflows and references
├── tool/
├── .github/
│   └── workflows/
│       └── gitleaks.yml   # Secret scanning
└── providers/             # Provider configs
```

---

## 🔒 Security

### Gitleaks Secret Scanning

This repo includes a GitHub Actions workflow that:

- ✅ Scans every push/PR for secrets
- ✅ Detects API keys, tokens, passwords
- ✅ Blocks commits with exposed secrets
- ✅ Creates security issues when found

---

## 🚀 Quick Start

### 1. Install OpenCode

```bash
# Using Bun (recommended)
bun install -g --trust @opencode/cli
```

### 2. Clone This Config

```bash
git clone https://github.com/MichaelFisher1997/opencode-config.git ~/.config/opencode
```

### 3. Authenticate

```bash
# OpenAI (Codex) - OAuth
opencode auth login

# ZhiPuAI - API Key
export ZHIPUAI_API_KEY="your-key"
```

### 4. Start Coding

```bash
opencode
```

---

## 💡 Usage Examples

### Use Specific Models

```bash
# Codex for coding tasks
opencode --model openai/gpt-5.2-codex-high "Write unit tests"
```

### Browser Automation

```bash
# OpenCode with Chrome DevTools
# MCP server automatically enabled for browser tasks
```

---

## ⚙️ Configuration

### Models

Configure models in `opencode.jsonc`.

### MCP Servers

Firecrawl connects over Tailscale on authorized devices. The API token stays
on Helsinki. Public page scraping runs there; web searches and blocked-site
fallback use Firecrawl Cloud. Check `/mcps` or `opencode mcp list`, then ask
“Use Firecrawl to scrape https://example.com and report the title.”

---

## 🔧 Troubleshooting

### Authentication Issues

```bash
# Re-authenticate
opencode auth logout
opencode auth login

# Check credentials
opencode auth list
```

### Model Not Found

- Verify model name in `opencode.jsonc`
- Check available models with `/models`
- Ensure authentication is complete

### Stale Model/Provider State

If OpenCode keeps using old provider or model selections after config changes, clear the desktop state cache under `~/.local/share/ai.opencode.desktop/` and restart OpenCode.

### Snapshots

Snapshots are enabled in `opencode.jsonc` with `"snapshots": true` for filesystem undo and revert behavior.

### OpenCode V2

This configuration uses native V2 fields: `agents`, `permissions`, `mcp.servers`, `update`, and `experimental.policies`.

Terminal settings live in `cli.json`, including Ctrl+Tab variant cycling and the built-in TPS display. The retained `tui.json` files are V1 settings and are ignored by V2 once `cli.json` exists.

To use ChatGPT, connect OpenAI and choose **Sign in with ChatGPT**. Keep local `service.json` settings out of Git because they contain the background service password.

Global instructions live in `AGENTS.md`; V2 does not currently load the additional files listed in `instructions`. Quit and restart OpenCode after migration. If a shared V2 service is already running, use `opencode service restart` to activate updated server configuration.

### MCP Server Issues

```bash
# Check MCP status
opencode mcp list

# Restart MCP servers
opencode mcp restart
```

---

## 📚 Resources

- [OpenCode V2 Docs](https://opencode.ai/v2/docs/)
- [V1 to V2 Migration](https://opencode.ai/v2/docs/migrate-v1)
- [Gitleaks](https://github.com/gitleaks/gitleaks)
- [ChatGPT sign-in](https://opencode.ai/docs/providers/#chatgpt)

---

## 🤝 Contributing

This is a personal configuration, but feel free to:

- Fork and adapt for your needs
- Suggest improvements via issues
- Share your own OpenCode configs

---

## 📝 License

This configuration is personal and not licensed for distribution.

OpenCode and related projects have their own licenses.

---

<div align="center">

**Built with ❤️ using OpenCode**

[Star](https://github.com/MichaelFisher1997/opencode-config) • [Issues](https://github.com/MichaelFisher1997/opencode-config/issues)

</div>
