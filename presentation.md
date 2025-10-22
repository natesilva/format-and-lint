---
marp: true
theme: default
paginate: true
---

<!-- _paginate: false -->

# 🚀 Biome
## One Tool to Rule Them All

Replace ESLint + Prettier with something **25x faster**

---

## Why Format & Lint?

**Consistency** - Code looks the same, regardless of who wrote it

**Quality** - Catch bugs before they reach production

**Collaboration** - No more style debates in code review

**DX** - Write messy code, auto-format makes it pretty

---

## The Problem

You're using **two separate tools** for code quality:

- 📝 ESLint for linting
- 🎨 Prettier for formatting
- 🐫 Two configs, two dependency trees, slower CI

**There's a better way.**

---

## Meet Biome

**One tool.** Lint + format in a single command.

**Minimal config.** Sensible defaults out of the box.

**Very fast.** Written in Rust, runs in milliseconds.

---

## How Fast? ⚡

| Tool | Speed |
|------|-------|
| Biome | 🟢 **1x** (baseline) |
| Prettier | 🟡 25x slower |
| ESLint | 🔴 15x slower |

**Source**: <https://github.com/biomejs/biome/blob/main/benchmark/README.md>

---

## Why Speed Matters

"A few seconds in CI is fine..."

**But it's running constantly in your editor:**
- Squigglies appear/disappear instantly
- Format-on-save is imperceptible
- No lag, no waiting

Speed === better DX.

---

## Configuration

### 🏚️ Old

- NPM packages
  - `eslint`
  - `@eslint/js`
  - `typescript-eslint`
  - `prettier`
  - `eslint-config-prettier`
- Config files
  - `eslint.config.mjs`
  - `.prettierrc`

---

## Configuration

### ✨ New

- NPM package: `@biomejs/biome`
- Config file: `biome.json`

---

## Getting Started

```bash
# Out with the old
pnpm uninstall eslint @eslint/js typescript-eslint prettier eslint-config-prettier
# Remove or backup: eslint.config.mjs, .prettierrc, .editorconfig
# Note: Confused? Looking for .eslintrc? ESLint changed their config files to a new non-backward-compatible format.

# In with the new
pnpm add -D @biomejs/biome
pnpm exec biome init
```

---

## Using Biome

```bash
# Check everything
pnpm exec biome check .

# Fix what can be fixed
pnpm exec biome check --write .
```

Add to `package.json`:
```json
{
  "scripts": {
    "lint": "tsc && biome check .",
    "lint:fix": "biome check --write ."
  }
}
```

---

## Migration Made Easy

Biome can migrate your existing configs:

```bash
pnpm exec biome migrate prettier --write
pnpm exec biome migrate eslint --write
```

Review the generated `biome.json` and you're good to go.

---

## IDE Integration

Install the **Biome** extension:
- Real-time feedback as you type
- Auto-fix on save
- Works with VS Code, IntelliJ, and more

---

## The Bottom Line

✅ **Faster** - 15-25x speed improvement
✅ **Simpler** - One tool, one config
✅ **Better DX** - Great IDE support
✅ **Modern** - Built for today's JavaScript/TypeScript

**Why wait?** Try it in your next project.

📚 [biomejs.dev](https://biomejs.dev)

---

<!-- _paginate: false -->

## Questions?
