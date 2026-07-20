# [Terminal bio site](https://pfiff.tech)

A macOS-style interactive terminal as a personal bio page. Plain HTML/CSS/JS — no frameworks, no build step.

<img width="2000" height="1304" alt="image" src="https://github.com/user-attachments/assets/c6ad1f89-c6d6-4a1d-bb59-d7723bcaac8d" />

**Try it:** open `index.html` in a browser, or host the files on any static webserver.

## Features

- Terminal UI with browser detection in the titlebar and device detection in the login line
- Inline ghost autosuggest (type `d` → `iscord` appears, Tab completes) with subcommand support
- Command history (arrow keys, `history`), strict argument validation
- Background music with `song enable|disable|volume 0-100`
- Click-to-copy Discord username with toast notification
- Themes (`theme dark|green|light`), matrix rain easter egg, clickable `ls` file listing

## Commands

```
about, clear, discord, echo, github, help, history, ls, matrix, shop, song, theme, uptime
```

## Files

```
index.html    page structure
style.css     styling + themes
script.js     terminal engine, commands, audio
background.jpg, hex.mp3, favicon/
```

## Deploy

Drop all files (keeping the `favicon/` folder) into your webserver's public folder so `index.html` is at the top level. HTTPS recommended — the clipboard feature requires a secure context.

## Customize

Edit the `PROFILE` object at the top of `script.js` (Discord name, server invite, GitHub, shop URL). Add a command by adding a function to `COMMANDS` — it appears in `help` and autocomplete automatically.
