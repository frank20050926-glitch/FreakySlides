# Platform Adaptation

How to use FreakySlides on different AI environments. Capabilities differ — do not assume
every platform supports native Skill installation.

## What "using the skill" means

The skill is plain Markdown + optional scripts. Any agent that can **read a file** can use
it: paste or upload `skill/SKILL.md` (and the reference you need), then ask it to follow the
workflow. Native installation just makes that automatic.

## Capability matrix

| Platform | Native skill install | File upload | Runs code/scripts | Browser render | Notes |
|---|---|---|---|---|---|
| Claude (claude.ai / Projects) | yes — Skills | yes | sandboxed, limited | no | use Projects + upload the skill |
| ChatGPT | limited / custom GPT | yes | Python sandbox | no | attach files in a conversation; no native skill |
| Claude Code | yes — `~/.claude/skills/` or project `.claude/skills/` | yes | yes (local) | yes via Playwright | strongest for build+QA |
| Codex | yes — AGENTS.md / skill file | yes | yes (local) | limited | put the workflow in AGENTS.md |
| Hermes | yes — `~/.hermes/skills/` | yes | yes | yes | full toolset |
| Generic agent | no | yes | depends | depends | upload SKILL.md and say "follow this" |

## Native install (when supported)

Copy the `skill/` folder into the platform's skill directory, or import it from the
platform's skill manager. The folder name should be `freakyslides` and `SKILL.md` sits at
its root.

- **Claude Code:** `cp -r skill ~/.claude/skills/freakyslides` (or project `.claude/skills/`).
- **Hermes:** `cp -r skill ~/.hermes/skills/freakyslides`.
- **Codex:** reference `SKILL.md` from `AGENTS.md` or place in the project docs.

## Fallback (no native install)

1. Upload `skill/SKILL.md` and the relevant `references/` file(s).
2. Ask: *"Follow the FreakySlides workflow in SKILL.md. Phase 01 brief: …"*

## Honesty rule

If a platform was **not actually tested**, mark it **untested** in your answer. Do not claim
"works on ChatGPT" unless you ran it. See `docs/development/QA_REPORT.md` for what this
repo actually tested.

## Scripts

`skill/scripts/` are stdlib-only, optional. If the platform cannot run code, the agent
should emit the HTML itself instead of calling a script, and say the script was not run.
