# Sheridan.Aspire.Platform

A [configuration source](https://aspire.dev/extensibility/config-sources/) for Aspire: [`aspire.config.json`](aspire.config.json) in a Git repository, from which the Aspire CLI takes the Sheridan templates, NuGet packages and agent skills.

It needs Aspire CLI 17.0 or later.

## What it provides

| Section | Provides | Used by | Version |
| --- | --- | --- | --- |
| `templateSources` | The templates in [Sheridan.Templates](https://github.com/two4suited/Sheridan.Templates/tree/main/templates) | `aspire new` | Not pinned: follows `main` |
| `integrationSources` | The [Sheridan.Aspire.Pulumi](https://github.com/two4suited/Sheridan.Aspire.Pulumi) packages on nuget.org | `aspire add` | Not pinned: whatever is published |
| `skillSources` | The `sheridan-skills` plugin from [Sheridan.Skills](https://github.com/two4suited/Sheridan.Skills) | `aspire agent init` | Pinned to a commit (`ref`) |

## Use it

Tell the CLI where the source is, for the current terminal session:

```bash
export ASPIRE_INIT_SOURCE_URL=https://github.com/two4suited/Sheridan.Aspire.Platform.git
```

```powershell
$env:ASPIRE_INIT_SOURCE_URL = "https://github.com/two4suited/Sheridan.Aspire.Platform.git"
```

The CLI shows what the source contains and warns that it can run code on your machine. Accept it only if you trust every repository and feed listed.

### New app

```bash
aspire new
```

Choose one of the Sheridan templates from the list. To run one without this config source:

```bash
aspire new --template-repository https://github.com/two4suited/Sheridan.Templates --template-path templates/aspire-azure-pulumi-starter --name MyApp --output ./MyApp
```

### Existing app

From the app's folder:

```bash
aspire update --use-config-source
aspire agent init
```

`aspire update --use-config-source` copies `skillSources` and `integrationSources` into the app's `aspire.config.json` and records the source under `configSource`. Template sources aren't copied. `aspire add` then searches the Sheridan packages, and `aspire agent init` registers the skills plugin with your coding agent. For Claude Code, that is written to `.claude/settings.json`.

To pick up later changes to this repository:

```bash
aspire update --config-source
```

This doesn't move a skills commit that is already registered with your agent: `aspire agent init` keeps it. For Claude Code, change the `ref` of the `sheridan` marketplace in `.claude/settings.json` yourself.

## Move the skills pin

After a change to the skills is merged in Sheridan.Skills:

1. Review the commits since the current `ref`, because skills can run code.
2. Set `skillSources.sheridan.ref` in `aspire.config.json` to the full 40-character commit ID on Sheridan.Skills `main`, and merge that through a pull request.
3. In each app that uses the source, run `aspire update --config-source`, then update the agent's own pin as above.

Templates and packages need no change here.

## Issues

Use the `triage-issues` skill (`.claude/skills/triage-issues/SKILL.md`) to label and prioritise issues. It is a copy: change it in [Sheridan.Skills](https://github.com/two4suited/Sheridan.Skills/blob/main/skills/triage-issues/SKILL.md) first, then copy the file here and [move the skills pin](#move-the-skills-pin).
