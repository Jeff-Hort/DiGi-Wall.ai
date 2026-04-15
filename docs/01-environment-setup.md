# Step 1 — Environment Setup (MacBook Pro 2020 + VS Code)

> **Goal of this step:** after you follow this doc top to bottom, your
> MacBook Pro 2020 is ready to build, run, and debug the entire Digi-Wall
> Phase 1 stack — web, mobile, 8 backend services, AI layer, and all
> datastores — with nothing else to install later.
>
> **Do not start Step 2 until every verification command at the bottom of
> this file prints ✅.**

---

## 1.0 Know your Mac

The 2020 MacBook Pro shipped in two architectures. Every install below
works on both, but a few commands diverge. Run this first:

```bash
uname -m
```

| Output | Your Mac | Notes |
|--------|----------|-------|
| `arm64` | 13" M1 (late 2020) | Best case — native ARM64 for every tool; Ollama uses Metal |
| `x86_64` | 13" or 16" Intel (early/mid 2020) | Everything works; AI inference on-device is CPU-only and slow — expect to use cloud GPU for the AI layer |

**Disk & RAM check:**

```bash
system_profiler SPHardwareDataType | grep -E "Memory|Chip|Model Name"
df -h /
```

**Minimum for full local stack:** 16 GB RAM, 40 GB free disk.
**Recommended:** 32 GB RAM so Postgres + ClickHouse + Kafka + Redis +
Vault + 8 Node services + Next.js + Expo can all run at once without
swapping.

---

## 1.1 macOS baseline

### 1.1.1 Xcode Command Line Tools (git, clang, make)

```bash
xcode-select --install
# If already installed, this prints "command line tools are already installed"
xcode-select -p    # should print /Library/Developer/CommandLineTools
```

### 1.1.2 Rosetta 2 (Apple Silicon only)

A few legacy vendor SDKs (some banking adapters, older NPM native
modules) ship x86 binaries. Install Rosetta once so you never get
stuck:

```bash
# Skip on Intel Macs
[ "$(uname -m)" = "arm64" ] && softwareupdate --install-rosetta --agree-to-license
```

---

## 1.2 Homebrew

Homebrew is the package manager everything else installs through.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

After install, add brew to your shell path. **The path differs by
architecture:**

```bash
# Apple Silicon
if [ "$(uname -m)" = "arm64" ]; then
  echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
  eval "$(/opt/homebrew/bin/brew shellenv)"
fi

# Intel
if [ "$(uname -m)" = "x86_64" ]; then
  echo 'eval "$(/usr/local/bin/brew shellenv)"' >> ~/.zprofile
  eval "$(/usr/local/bin/brew shellenv)"
fi

brew --version
```

---

## 1.3 Git + GitHub

Git comes with the command line tools. Configure it once:

```bash
git config --global user.name  "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global core.autocrlf input
```

Install GitHub CLI and sign in:

```bash
brew install gh
gh auth login        # choose GitHub.com, HTTPS, authenticate via browser
gh auth status       # verify
```

---

## 1.4 Node.js 24 LTS via nvm

We pin Node with `nvm` rather than `brew install node` so every engineer
on the team runs the same version.

```bash
brew install nvm
mkdir -p ~/.nvm

# Add to ~/.zshrc
cat >> ~/.zshrc <<'EOF'

# nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$(brew --prefix)/opt/nvm/nvm.sh" ] && . "$(brew --prefix)/opt/nvm/nvm.sh"
[ -s "$(brew --prefix)/opt/nvm/etc/bash_completion.d/nvm" ] && . "$(brew --prefix)/opt/nvm/etc/bash_completion.d/nvm"
EOF

# Reload shell
source ~/.zshrc

nvm install 24
nvm alias default 24
nvm use 24
node --version       # should print v24.x.x
```

### 1.4.1 Corepack + pnpm + turbo

```bash
corepack enable
corepack prepare pnpm@latest --activate
pnpm --version

npm install -g turbo
turbo --version
```

---

## 1.5 Python 3.12 via pyenv (for the AI layer)

```bash
brew install pyenv
brew install openssl readline sqlite3 xz zlib tcl-tk

cat >> ~/.zshrc <<'EOF'

# pyenv
export PYENV_ROOT="$HOME/.pyenv"
[[ -d $PYENV_ROOT/bin ]] && export PATH="$PYENV_ROOT/bin:$PATH"
eval "$(pyenv init -)"
EOF

source ~/.zshrc

pyenv install 3.12.7
pyenv global 3.12.7
python --version     # should print Python 3.12.7
pip install --upgrade pip pipx uv
```

`uv` is the fast Python package + venv manager we use for the FastAPI
AI layer. `pipx` is for installing CLI tools like `poetry` in isolated
envs.

---

## 1.6 Docker Desktop

```bash
brew install --cask docker
open -a Docker
```

**One-time Docker Desktop configuration** (do this in the Docker
Desktop GUI, Settings → Resources):

| Setting | Value |
|---------|-------|
| CPUs | at least 4 |
| Memory | **at least 8 GB** (12 GB if you have 32 GB RAM) |
| Swap | 2 GB |
| Disk image size | 80 GB |
| Use Rosetta for x86/amd64 emulation on Apple Silicon | **ON** |
| Virtualization framework | Apple Virtualization framework (M1), default (Intel) |

Verify:

```bash
docker --version
docker compose version
docker run --rm hello-world
```

---

## 1.7 Datastore CLIs (for local debugging)

```bash
# PostgreSQL 18 client only (server runs in Docker)
brew install libpq
brew link --force libpq
psql --version

# Redis CLI
brew install redis
redis-cli --version

# ClickHouse CLI (optional but handy)
brew install --cask clickhouse
clickhouse-client --version

# Kafka CLI tools
brew install kcat     # formerly kafkacat — quick Kafka produce/consume
kcat -V
```

---

## 1.8 HashiCorp Vault CLI

```bash
brew tap hashicorp/tap
brew install hashicorp/tap/vault
vault --version
```

---

## 1.9 Temporal CLI

Temporal runs in Docker Compose as a service. The CLI talks to it from
your host.

```bash
brew install temporal
temporal --version
```

---

## 1.10 Ollama (local AI inference fallback)

On M1 Macs, Ollama uses Metal acceleration and is fast enough for
development. On Intel 2020 Macs, Ollama runs on CPU — usable for
wiring up request flows, but plan on a cloud GPU for realistic
inference testing.

```bash
brew install ollama
brew services start ollama
ollama pull llama3.2          # small, fast; good for dev
ollama pull nomic-embed-text  # embeddings for retrieval
ollama list
```

---

## 1.11 Expo + iOS/Android mobile tooling

```bash
# Expo CLI
npm install -g expo-cli eas-cli

# iOS simulator — comes with Xcode (full Xcode, not just CLT)
# Only install full Xcode if you plan to run the iOS sim
# From App Store, or:
#   https://developer.apple.com/download (requires free Apple ID)
xcode-select -p     # after installing Xcode.app run: sudo xcode-select -s /Applications/Xcode.app/Contents/Developer

# iOS simulator runtime (once Xcode is installed)
xcodebuild -downloadPlatform iOS

# Android — install Android Studio via cask if you want the emulator
brew install --cask android-studio
```

Android Studio first-run: open it, run the setup wizard, install the
latest SDK + one system image (e.g. `Pixel 7 / Android 14`). Set:

```bash
cat >> ~/.zshrc <<'EOF'

# Android
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools"
EOF
source ~/.zshrc
adb --version
```

---

## 1.12 Visual Studio Code

```bash
brew install --cask visual-studio-code
code --version
```

### 1.12.1 Required extension pack

Run this once — it installs every extension we rely on:

```bash
EXTS=(
  # Core TypeScript / Node
  dbaeumer.vscode-eslint
  esbenp.prettier-vscode
  orta.vscode-jest
  ms-vscode.vscode-typescript-next

  # React / Next / Tailwind / Expo
  bradlc.vscode-tailwindcss
  expo.vscode-expo-tools

  # Python / FastAPI / AI layer
  ms-python.python
  ms-python.vscode-pylance
  charliermarsh.ruff
  ms-toolsai.jupyter

  # Docker / Kubernetes / YAML
  ms-azuretools.vscode-docker
  redhat.vscode-yaml
  ms-kubernetes-tools.vscode-kubernetes-tools

  # Databases
  mtxr.sqltools
  mtxr.sqltools-driver-pg
  cweijan.vscode-redis-client
  redhat.vscode-xml

  # Monorepo / turbo / pnpm
  vivaxy.vscode-conventional-commits
  wayou.vscode-todo-highlight

  # GitHub
  github.vscode-pull-request-github
  github.copilot

  # Kafka / protobuf
  jeppeandersen.vscode-kafka

  # REST / OpenAPI
  rangav.vscode-thunder-client
  42crunch.vscode-openapi

  # HashiCorp Vault / HCL
  hashicorp.hcl
  hashicorp.terraform

  # Accessibility / a11y for the HUD and app
  deque-systems.vscode-axe-linter
)

for ext in "${EXTS[@]}"; do code --install-extension "$ext"; done
```

*(The Claude Code extension, if you use it, is `anthropic.claude-code`.)*

### 1.12.2 Project-level VS Code config

We ship `.vscode/settings.json`, `.vscode/extensions.json`, and
`.vscode/launch.json` with the repo in **Step 2** — you don't need to
configure VS Code manually. This keeps every developer's editor
aligned.

---

## 1.13 Optional but recommended

```bash
# jq, fzf, ripgrep, bat — better CLI ergonomics
brew install jq fzf ripgrep bat httpie

# direnv — auto-loads .envrc per-project, so you never leak dev secrets into your shell
brew install direnv
echo 'eval "$(direnv hook zsh)"' >> ~/.zshrc
source ~/.zshrc

# 1Password CLI — if your team stores shared dev credentials in 1Password
brew install --cask 1password-cli
```

---

## 1.14 Shell QoL (recommended)

If you're not already on it, zsh + a prompt that shows node version,
git branch, and pnpm workspace helps enormously in a monorepo:

```bash
# Starship prompt (fast, shows node/python/git/package manager)
brew install starship
echo 'eval "$(starship init zsh)"' >> ~/.zshrc
source ~/.zshrc
```

---

## 1.15 Apple Developer / TestFlight (if you will ship mobile beta)

Only needed when we get to Step 15 — you can skip until then.

- Sign in to Xcode with your Apple ID (Xcode → Settings → Accounts).
- Enroll in the Apple Developer Program (paid, $99/yr) when you're
  ready to push TestFlight builds. Free Apple ID is enough for
  simulator + one device.

---

## 1.16 Smart-device SDK staging (used in Step 16)

No install today — this is just a heads-up about what will be added in
Step 16 when we stand up the glasses / Vision surfaces:

- **Meta Spark / Meta Quest** — Meta Spark Studio for Ray-Ban. Mac
  build. Installed in Step 16.
- **Apple Vision Pro** — visionOS SDK ships inside Xcode 15.2+. Already
  covered by 1.11.
- **WebXR** — no SDK, standard browser API; used from the web app.
- **Siri / Shortcuts** — iOS-only. Covered by Xcode 1.11.

---

## 1.17 Verify everything

Copy-paste this entire block. Every line should print a version, not an
error.

```bash
echo "== shell =="            && echo "$SHELL"
echo "== arch =="             && uname -m
echo "== xcode CLT =="        && xcode-select -p
echo "== brew =="             && brew --version | head -1
echo "== git =="              && git --version
echo "== gh =="               && gh --version | head -1
echo "== nvm =="              && nvm --version
echo "== node =="             && node --version
echo "== pnpm =="             && pnpm --version
echo "== turbo =="            && turbo --version
echo "== pyenv =="            && pyenv --version
echo "== python =="           && python --version
echo "== uv =="               && uv --version
echo "== docker =="           && docker --version
echo "== docker compose =="   && docker compose version
echo "== psql =="             && psql --version
echo "== redis-cli =="        && redis-cli --version
echo "== kcat =="             && kcat -V | head -1
echo "== vault =="            && vault --version
echo "== temporal =="         && temporal --version
echo "== ollama =="           && ollama --version
echo "== expo =="             && npx --yes expo --version
echo "== eas =="              && eas --version
echo "== vscode =="           && code --version | head -1
```

If any line fails, scroll back to the matching section and re-run that
install block. **Do not proceed to Step 2 until every line prints a
version.**

---

## 1.18 Clone the repo (this is the last thing in Step 1)

```bash
mkdir -p ~/code && cd ~/code
gh repo clone jeff-hort/digi-wall.ai
cd digi-wall.ai
git checkout claude/digi-wall-phase-1-ZWxdk

# Open it in VS Code
code .
```

When VS Code opens, it will prompt you to install the recommended
extensions from `.vscode/extensions.json` (shipped in Step 2). Click
**Install All**.

---

## Step 1 — Done

You now have:

- ✅ Node 24, pnpm, turbo
- ✅ Python 3.12, uv, pipx
- ✅ Docker Desktop configured for the full local stack
- ✅ Postgres / Redis / Kafka / ClickHouse / Vault / Temporal CLIs
- ✅ Ollama for local AI inference
- ✅ Expo, Android SDK, (optionally) full Xcode for iOS sim
- ✅ VS Code with every extension the project uses
- ✅ The repo cloned, on the Phase 1 branch, open in VS Code

Ping me to proceed to **Step 2 — Monorepo Foundation** (pnpm
workspace, Turborepo pipeline, bootstrap script, shared tsconfig, and
the `.vscode/` settings/extensions/launch configs that lock the editor
experience for every developer on the team).
