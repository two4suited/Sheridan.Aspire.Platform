# Sheridan.Aspire.Platform

A [configuration source](https://aspire.dev/extensibility/config-sources/) for Aspire: [`aspire.config.json`](aspire.config.json) in a Git repository, from which the Aspire CLI takes the Sheridan templates, NuGet packages and agent skills.

It needs Aspire CLI 17.0 or later.

[Documentation site](https://brianpsheridan.com/Sheridan.Aspire.Platform/), with links to the documentation of the other Sheridan projects.

## What it provides

| Section | Provides | Used by | Version |
| --- | --- | --- | --- |
| `templateSources` | The templates in [Sheridan.Templates](https://github.com/two4suited/Sheridan.Templates/tree/main/templates) | `aspire new` | Not pinned: follows `main` |
| `integrationSources` | The [Sheridan.Aspire.Pulumi](https://github.com/two4suited/Sheridan.Aspire.Pulumi) packages on nuget.org | `aspire add` | Not pinned: whatever is published |
| `skillSources` | The `sheridan-aspire` plugin from [Sheridan.Skills](https://github.com/two4suited/Sheridan.Skills#readme): the Aspire, Pulumi, Entra and TypeSpec skills, without its GitHub workflow skills | `aspire agent init` | Pinned to a commit (`ref`) |

## Use it

Tell the CLI where the source is, for the current terminal session:

```bash
export ASPIRE_INIT_SOURCE_URL=https://github.com/two4suited/Sheridan.Aspire.Platform.git
```

```powershell
$env:ASPIRE_INIT_SOURCE_URL = "https://github.com/two4suited/Sheridan.Aspire.Platform.git"
```

Before you accept, the CLI shows only this repository's address and warns that the source can run code on your machine. It doesn't list what is inside, so read [`aspire.config.json`](aspire.config.json) first, and accept only if you trust every repository and feed in it. `--use-config-source` accepts without asking.

To create an app or add Aspire to an existing codebase, the commands are `aspire new` and `aspire init`; both offer the source. In an existing app that hasn't adopted or declined it, a plain `aspire update` offers it too, and its prompt defaults to yes, which [replaces the app's own sources](#existing-app).

### New app

```bash
aspire new
```

Choose one of the Sheridan templates from the list. To create an app from one without this config source:

```bash
aspire new --template-repository https://github.com/two4suited/Sheridan.Templates --template-path templates/aspire-azure-pulumi-starter --name MyApp --output ./MyApp
```

### Existing app

**Adopting the source replaces the app's own `skillSources` and `integrationSources`.** Both sections are replaced as a whole, so private feeds, team skills and `"default": { "enabled": false }` entries in them are removed.

From the app's folder, with `ASPIRE_INIT_SOURCE_URL` set. Commit your work first: `aspire update` also does its normal job of updating the app's packages, and Git is how you get your entries back.

```bash
aspire update --use-config-source
# add your own skillSources and integrationSources entries back now (see git diff aspire.config.json)
aspire agent init
```

`aspire update --use-config-source` copies `skillSources` and `integrationSources` into the app's `aspire.config.json` and records the source under `configSource`. Template sources aren't copied. If the app had entries of its own, look at `git diff aspire.config.json` and add them back next to `sheridan`. `aspire add` then searches the Sheridan packages, and `aspire agent init` registers the skills plugin with your coding agent. That is written to `.claude/settings.json` for Claude Code and `.github/copilot/settings.json` for Copilot. OpenCode doesn't get the Sheridan skills: it only registers sources that publish an OpenCode skills catalog, which this one doesn't, and `aspire agent init` skips them without a message.

To pick up later changes to this repository (this replaces both sections again, so your own entries have to be added back each time):

```bash
aspire update --config-source
```

This doesn't move a skills commit that is already registered with your agent: `aspire agent init` keeps it, and the "Git ref" it prints is the configured commit, not necessarily the one the agent uses. Change the `ref` of the `sheridan` marketplace yourself, in `.claude/settings.json` and `.github/copilot/settings.json`, whichever the app has. If you installed the skills with the Global scope, change it in your user-level settings instead.

An app set up before the plugin was renamed enables `sheridan-skills`, which holds every skill, the GitHub workflow ones included. `aspire agent init` adds `sheridan-aspire` next to it and keeps the old `ref`, where `sheridan-aspire` doesn't exist. So in the same files, move the `ref` and make `sheridan-aspire@sheridan` the only Sheridan entry under `enabledPlugins`: remove `sheridan-skills@sheridan`.

### Opt out

Declining the source records `"configSource": { "optOut": true }` in the app's `aspire.config.json`, and the CLI stops offering it for that app. You can also set it yourself. It doesn't remove settings already applied. To opt back in, delete the `configSource` property and run `aspire update --use-config-source`.

## Automation and pinning

With `ASPIRE_INIT_SOURCE_URL` set, `aspire new` and `aspire init` run with `--non-interactive` (in CI, or by an agent) fail unless you say whether to use the source. This includes the `--template-repository` command above:

```bash
aspire new --template-repository https://github.com/two4suited/Sheridan.Templates --template-path templates/aspire-azure-pulumi-starter --name MyApp --output ./MyApp --non-interactive --use-config-source false
```

Use `--use-config-source` to accept the source, or `--use-config-source false` to decline it. `aspire update` doesn't ask when unattended: without the flag it leaves the source alone. It also needs `--yes`:

```bash
aspire update --yes --non-interactive --use-config-source   # adopt the source
aspire update --yes --non-interactive --config-source       # refresh an app that has it
```

Two more variables ([Aspire docs](https://aspire.dev/extensibility/config-sources/)):

- `ASPIRE_INIT_SOURCE_REF`: a branch or full commit ID of this repository, read only when `ASPIRE_INIT_SOURCE_URL` is set. Set it to a commit you have reviewed, so that a later change here isn't picked up unnoticed. The templates and packages stay unpinned (see the table above). The value is saved in the app as `configSource.ref`, and `aspire update --config-source` uses the saved value, not the variable. So to move a pinned app, edit `configSource.ref` in its `aspire.config.json` first, then refresh.
- `ASPIRE_INIT_SOURCE_README_URL`: a "read more" link shown with the consent prompt.

## Move the skills pin

After a change to the skills is merged in Sheridan.Skills:

1. Review the commits since the current `ref`, because skills can run code.
2. Set `skillSources.sheridan.ref` in `aspire.config.json` to the full 40-character commit ID on Sheridan.Skills `main`, and merge that through a pull request.
3. In each app that uses the source, run `aspire update --config-source` (first move `configSource.ref`, if the app has one, as [above](#automation-and-pinning)), then update the agent's own pin, and the plugin name if it changed, as above.

Templates and packages need no change here.

## Issues

Use the `triage-issues` skill (`.claude/skills/triage-issues/SKILL.md`) to label and prioritise issues. It is a copy: change it in [Sheridan.Skills](https://github.com/two4suited/Sheridan.Skills/blob/main/skills/triage-issues/SKILL.md) first, then copy the file here and [move the skills pin](#move-the-skills-pin).
