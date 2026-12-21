# dotfiles

Personal dotfiles for Arch Linux + Hyprland, managed with GNU Stow.

## Setup

```bash
cd ~/projects/dotfiles
stow -d ~/projects/dotfiles -t ~ bash profile ghostty nvim tmux starship hypr hyprlock hyprpaper mako waybar bin agents mimeapps
stow --no-folding -d ~/projects/dotfiles/pi/pi-roam -t ~ config
```

## Packages

| Package | Contents |
|---------|----------|
| `bash` | `.bashrc`, `.bash_profile` |
| `profile` | `.profile` — env vars, PATH, Wayland |
| `ghostty` | Terminal config |
| `nvim` | Neovim config (ThePrimeagen-based) |
| `tmux` | tmux config + TPM plugins |
| `starship` | Prompt config |
| `hypr` | Hyprland config |
| `hyprlock` | Lock screen config |
| `hyprpaper` | Wallpaper config |
| `mako` | Notifications config |
| `waybar` | Status bar config |
| `bin` | Scripts: `tmux-sessionizer`, `wallpaper-rotate`, `powermenu`, `agents-init`, `agents-setup` |
| `agents` | Central `AGENTS.md` for Claude Code, Codex, Opencode, and Pi Roam |
| `mimeapps` | Default file associations |
| `pi/pi-roam/config` | Plugin sources for the default Pi Roam instance |

## Scripts

- `tmux-sessionizer` — fuzzy find and switch tmux sessions (`Ctrl+f` in nvim/tmux)
- `wallpaper-rotate` — randomly rotates wallpapers from `~/Pictures/Wallpapers/` hourly
- `agents-init` — creates `AGENTS.md` + `CLAUDE.md` symlink in a project
- `agents-setup` — symlinks the shared `AGENTS.md` into each supported harness

## Agent harnesses

After installing any of Claude Code, Codex, Opencode, or Pi Roam:

```bash
agents-setup
```

## Pi Roam plugins

List plugins in `pi/pi-roam/config/.config/pi/server/default/pi.json` under
`plugins.sources`:

- For a personal plugin, keep its code in `pi/pi-roam/plugins/<name>/` and add
  its folder path, e.g. `~/projects/dotfiles/pi/pi-roam/plugins/agent-office`.
- For a third-party plugin, add the source directly, e.g.
  `npm:@example/roam-plugin@1.2.3` or `git:github.com/example/roam-plugin@<commit>`
  (use the full commit hash). Don't copy the installed code into `plugins/`.
  Installing via the UI or CLI doesn't update `pi.json`; list sources in the
  file if you want them reproduced on another machine.

Run `pi-roam plugin sources` to check their status. Stow only the `config`
package with `--no-folding`, so only `pi.json` is linked. Roam manages installed
copies and runtime data outside the repo.

## Personal skills

Keep your own reusable workflows in `.agents/skills/<skill-name>/SKILL.md`.
Each `SKILL.md` starts with YAML frontmatter containing `name` and `description`,
followed by the workflow instructions. Add scripts or references only when needed.

`agents-setup` links `~/.agents/skills` to this repo's `.agents/skills`, making
these skills available to Codex across projects. It leaves an existing skills
directory or a link to another location untouched and asks you to merge it first.

On another machine, clone the dotfiles, Stow `bin` and `agents`, then run
`agents-setup`. Commit and push skill changes to sync them through Git.

In Codex CLI or the IDE extension, invoke a skill with `$skill-name`. Codex can
also select it when a request matches its description. Keep workflows specific
to a project in that project's `.agents/skills` instead.

Reference: [OpenAI skills documentation](https://learn.chatgpt.com/docs/build-skills).

## Key bindings (Hyprland)

| Key | Action |
|-----|--------|
| `Super+Q` | Open terminal |
| `Super+E` | Open Dolphin |
| `Super+R` | App launcher |
| `Super+C` | Close window |
| `Super+L` | Lock screen |
| `Super+B` | Bluetooth manager |
| `Super+F` | Toggle fullscreen |
| `Super+M` | Shutdown |
| `Super+Shift+M` | Reboot |
| `Print` | Screenshot fullscreen |
| `Super+Print` | Screenshot window |
| `Super+Shift+Print` | Screenshot region |
| `Super+Shift+V` | Clipboard history |
| `Super+1..10` | Switch workspace |
| `Super+Shift+1..10` | Move window to workspace |

## Notes

- Wallpapers go in `~/Pictures/Wallpapers/`
- Screenshots save to `~/Pictures/Screenshots/`
- Font: JetBrainsMono Nerd Font
- SDDM theme: sddm-astronaut (jake the dog) — installed separately, not in dotfiles
