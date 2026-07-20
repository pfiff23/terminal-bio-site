const PROFILE = {
  discord: "pfiff23",
  discordServer: "https://discord.gg/mnEEvMZBAg",
  github: "https://github.com/pfiff23/",
  shop: "https://pfiff.sellauth.com",
};

const LAUNCH = new Date("2026-07-20T00:00:00");

function detectBrowser() {
  const ua = navigator.userAgent;
  if (navigator.brave?.isBrave || /Brave/i.test(ua)) return "brave";
  if (/Firefox\//i.test(ua)) return "firefox";
  if (/Edg\//i.test(ua)) return "edge";
  if (/OPR\/|Opera/i.test(ua)) return "opera";
  if (/SamsungBrowser/i.test(ua)) return "samsung";
  if (/Chrome\//i.test(ua)) return "chrome";
  if (/Safari\//i.test(ua)) return "safari";
  return "browser";
}

function detectDevice() {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iphone";
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
  return "mobile";
}

const output = document.getElementById("output");
const input = document.getElementById("cmd-input");
const body = document.getElementById("terminal-body");

const history = [];
let historyIndex = -1;
let currentTheme = "dark";

function esc(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function link(url, label) {
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label ?? url)}</a>`;
}

function print(html, className = "") {
  const line = document.createElement("div");
  if (className) line.className = className;
  line.innerHTML = html;
  output.appendChild(line);
  body.scrollTop = body.scrollHeight;
}

function printEcho(rawCmd) {
  print(
    `<span class="line-prompt">pfiff@macbook <span class="prompt-path">~</span> %</span> ${esc(rawCmd)}`,
    "line-cmd"
  );
}

const COMMANDS = {
  help() {
    print("Usage: [command] [options]");
    print("");
    print(COMMAND_NAMES.join(", "));
  },
  about() {
    print("Hi there! 👋");
    print("");
    print(`My name is <span class="hl">pfiff</span> and I'm passionate about <span class="hl">C++</span> and <span class="hl">System Internals</span>.`);
    print(`Check out my ${link(PROFILE.shop, "shop")} and my ${link(PROFILE.github, "github")}.`);
    print("");
    print(`If you missed out on <span class="hl">Bitcoin</span>, make sure you don't miss out on <span class="hl">AI</span> :)`);
  },
  discord(args) {
    const sub = args[0] ?? "user";
    if (args.length > 1) {
      print(`discord ${esc(sub)}: wrong option '${esc(args.slice(1).join(" "))}'`, "line-error");
      print("Usage: discord [user|server]");
      return;
    }
    if (sub === "user") {
      print(
        `Discord: <span class="line-accent copy-user" data-copy="${esc(PROFILE.discord)}" title="Click to copy">${esc(PROFILE.discord)}</span>`
      );
      print("Copy my username and add me!", "line-dim");
    } else if (sub === "server") {
      print(`Server: ${link(PROFILE.discordServer)}`);
      print("Feel free to join!", "line-dim");
    } else {
      print(`discord: wrong option '${esc(sub)}'`, "line-error");
      print("Usage: discord [user|server]");
    }
  },
  echo(args, rest) {
    print(esc(rest));
  },
  github() {
    print(`GitHub: ${link(PROFILE.github)}`);
    print("Check out my projects!", "line-dim");
  },
  history() {
    if (!history.length) {
      print("No commands yet.", "line-dim");
      return;
    }
    history.forEach((cmd, i) => print(`${String(i + 1).padStart(4)}  ${esc(cmd)}`));
  },
  ls() {
    const files = [
      ["about.txt", "about"],
      ["discord.lnk", "discord"],
      ["github.lnk", "github"],
      ["shop.lnk", "shop"],
      ["song.mp3", "song"],
    ];
    print(
      files
        .map(([f, c]) => `<span class="ls-item" data-cmd="${c}" title="Click to open">${f}</span>`)
        .join("  ")
    );
    print("Click a file to open it.", "line-dim");
  },
  matrix() {
    if (document.querySelector(".matrix-canvas")) return;
    print("Entering the matrix... press any key to wake up.", "line-dim");
    const canvas = document.createElement("canvas");
    canvas.className = "matrix-canvas";
    document.body.appendChild(canvas);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const glyphs = "アィウェカキクサシスセタチツナニハヒフミムメヤラリルレワン0123456789ABCDEF";
    const size = 14;
    const drops = new Array(Math.ceil(canvas.width / size)).fill(1);
    const timer = setInterval(() => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#3fd97f";
      ctx.font = `${size}px monospace`;
      for (let i = 0; i < drops.length; i++) {
        ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * size, drops[i] * size);
        if (drops[i] * size > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }, 50);
    const stop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      clearInterval(timer);
      canvas.remove();
      window.removeEventListener("keydown", stop, true);
      window.removeEventListener("pointerdown", stop, true);
      input.focus();
    };
    setTimeout(() => {
      window.addEventListener("keydown", stop, true);
      window.addEventListener("pointerdown", stop, true);
    }, 100);
  },
  shop() {
    print(`Shop: ${link(PROFILE.shop)}`);
    print("Check out my cheats!", "line-dim");
  },
  song(args) {
    const sub = args[0] ?? "enable";
    if (sub === "enable" || sub === "disable") {
      if (args.length > 1) {
        print(`song ${esc(sub)}: wrong option '${esc(args.slice(1).join(" "))}'`, "line-error");
        print("Usage: song [enable|disable|volume 0-100]");
        return;
      }
      if (sub === "enable") {
        if (songEnabled && !bgSong.paused && !bgSong.muted) return;
        songEnabled = true;
        bgSong.muted = false;
        bgSong.play().catch(() => {});
        print("Song enabled ♪", "line-dim");
      } else {
        songEnabled = false;
        bgSong.pause();
        print("Song disabled", "line-dim");
      }
    } else if (sub === "volume") {
      const v = Number(args[1]);
      if (args.length !== 2 || !/^\d+$/.test(args[1]) || v > 100) {
        print(`song volume: wrong option '${esc(args.slice(1).join(" "))}'`, "line-error");
        print("Usage: song volume [0-100]");
        return;
      }
      bgSong.volume = v / 100;
      print(`Volume set to ${v}%`, "line-dim");
    } else {
      print(`song: wrong option '${esc(args.join(" "))}'`, "line-error");
      print("Usage: song [enable|disable|volume 0-100]");
    }
  },
  theme(args) {
    const themes = ["dark", "green", "light"];
    if (!args.length) {
      print(`Current theme: ${currentTheme}`);
      print("Usage: theme [dark|green|light]");
      return;
    }
    if (args.length > 1 || !themes.includes(args[0])) {
      print(`theme: wrong option '${esc(args.join(" "))}'`, "line-error");
      print("Usage: theme [dark|green|light]");
      return;
    }
    currentTheme = args[0];
    document.body.classList.toggle("theme-green", currentTheme === "green");
    document.body.classList.toggle("theme-light", currentTheme === "light");
    print(`Theme set to ${currentTheme}`, "line-dim");
  },
  uptime() {
    const days = Math.max(0, Math.floor((Date.now() - LAUNCH.getTime()) / 86400000));
    print(`up ${days} day${days === 1 ? "" : "s"} — online since Jul 20, 2026`);
  },
  clear() {
    output.innerHTML = "";
  },
};

const COMMAND_NAMES = Object.keys(COMMANDS).sort((a, z) => a.localeCompare(z));

const SUBCOMMANDS = {
  discord: ["server", "user"],
  song: ["volume", "enable", "disable"],
  theme: ["dark", "green", "light"],
};

const ARG_COMMANDS = new Set([...Object.keys(SUBCOMMANDS), "echo"]);

const bgSong = new Audio("hex.mp3");
bgSong.loop = true;
bgSong.volume = 0.3;
let songEnabled = true;

function tryPlaySong() {
  if (!songEnabled) return;

  const unmute = () => {
    ["pointerdown", "keydown", "touchend", "click"].forEach((ev) =>
      window.removeEventListener(ev, unmute)
    );
    if (!songEnabled) return;
    bgSong.muted = false;
    bgSong.play().catch(() => {});
  };
  const onFirstGesture = () =>
    ["pointerdown", "keydown", "touchend", "click"].forEach((ev) =>
      window.addEventListener(ev, unmute)
    );

  bgSong.play().then(
    () => {
      if (bgSong.muted) onFirstGesture();
    },
    () => {
      bgSong.muted = true;
      bgSong.play().catch(() => {});
      onFirstGesture();
    }
  );
}

function execute(rawCmd) {
  const trimmed = rawCmd.trim();
  printEcho(rawCmd);
  if (!trimmed) return;

  const parts = trimmed.toLowerCase().split(/\s+/);
  const name = parts[0];
  const args = parts.slice(1);
  const rest = trimmed.replace(/^\S+\s*/, "");
  const command = COMMANDS[name];
  if (command) {
    if (args.length && !ARG_COMMANDS.has(name)) {
      print(`${esc(name)}: wrong option '${esc(args.join(" "))}'`, "line-error");
    } else {
      command(args, rest);
    }
  } else {
    print(`${esc(name)}: command not found`, "line-error");
  }
  print("");
}

const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

output.addEventListener("click", (e) => {
  const copyEl = e.target.closest(".copy-user");
  if (copyEl) {
    copyText(copyEl.dataset.copy).then((ok) =>
      showToast(ok ? `Copied "${copyEl.dataset.copy}" to clipboard ✓` : "Couldn't copy — please select it manually")
    );
    return;
  }
  const lsEl = e.target.closest(".ls-item");
  if (lsEl) execute(lsEl.dataset.cmd);
});

const ghost = document.getElementById("ghost");

function currentSuggestion() {
  const raw = input.value;
  if (!raw.trim() || raw !== raw.trimStart()) return null;
  const lower = raw.toLowerCase();
  const parts = lower.split(/\s+/);

  if (parts.length === 1) {
    const match = COMMAND_NAMES.find((c) => c.startsWith(lower));
    if (!match) return null;
    if (match === lower && SUBCOMMANDS[match]) {
      return `${lower} ${SUBCOMMANDS[match][0]}`;
    }
    return match;
  }

  if (parts.length === 2) {
    const subs = SUBCOMMANDS[parts[0]];
    const match = subs?.find((s) => s.startsWith(parts[1]));
    if (match) return `${parts[0]} ${match}`;
  }

  return null;
}

function updateGhost() {
  const s = currentSuggestion();
  ghost.textContent = s ? " ".repeat(input.value.length) + s.slice(input.value.length) : "";
}

function submitCommand() {
  const value = input.value;
  if (value.trim()) {
    history.push(value);
  }
  historyIndex = history.length;
  input.value = "";
  updateGhost();
  execute(value);
}

document.getElementById("cmd-form").addEventListener("submit", (e) => {
  e.preventDefault();
  submitCommand();
});

input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    e.preventDefault();
    if (historyIndex > 0) {
      historyIndex--;
      input.value = history[historyIndex];
      updateGhost();
      requestAnimationFrame(() =>
        input.setSelectionRange(input.value.length, input.value.length)
      );
    }
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (historyIndex < history.length - 1) {
      historyIndex++;
      input.value = history[historyIndex];
    } else {
      historyIndex = history.length;
      input.value = "";
    }
    updateGhost();
  } else if (e.key === "Tab") {
    e.preventDefault();
    const s = currentSuggestion();
    if (s) {
      input.value = s;
      updateGhost();
    }
  } else if ((e.ctrlKey || e.metaKey) && e.key === "l") {
    e.preventDefault();
    output.innerHTML = "";
  } else if (e.ctrlKey && e.key === "c") {
    if (!window.getSelection()?.toString()) {
      printEcho(input.value + "^C");
      input.value = "";
      historyIndex = history.length;
      updateGhost();
    }
  }
});

input.addEventListener("input", updateGhost);

body.addEventListener("mouseup", () => {
  if (!window.getSelection()?.toString()) input.focus();
});

function boot() {
  document.getElementById("titlebar-text").textContent =
    `pfiff@${detectBrowser()} — zsh — 80×24`;
  print(`Last login: ${new Date().toDateString()} on ${detectDevice()}`, "line-dim");
  print("");
  print(`Type 'help' to see the available commands.`);
  print("");
  input.focus();
  tryPlaySong();
}

boot();
