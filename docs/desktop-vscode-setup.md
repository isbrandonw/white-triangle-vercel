# Desktop VSCode Setup Guide

## Quick Fix for Syntax Highlighting

### Step 1: Install Required Extensions

Open VSCode Extensions panel (`Ctrl+Shift+P` → "Extensions: Install Extensions") and install:

**Essential (Must Have):**
1. `Vue.volar` - Vue Language Features (Official)
2. `Vue.vscode-typescript-vue-plugin` - TypeScript Vue Plugin

**Recommended:**
3. `bradlc.vscode-tailwindcss` - Tailwind CSS IntelliSense
4. `esbenp.prettier-vscode` - Prettier
5. `antfu.iconify` - Iconify IntelliSense

### Step 2: Disable Conflicting Extensions

**IMPORTANT:** If you have these installed, UNINSTALL them:
- ❌ `octref.vetur` (Vetur)
- ❌ Any other Vue extensions

Vetur and Volar conflict with each other!

### Step 3: Enable Takeover Mode

1. Open Command Palette (`Ctrl+Shift+P`)
2. Type: `Extensions: Show Built-in Extensions`
3. Find: `TypeScript and JavaScript Language Features`
4. Right-click → `Disable (Workspace)`
5. Reload VSCode

### Step 4: Reload VSCode

1. `Ctrl+Shift+P`
2. Type: `Developer: Reload Window`
3. Press Enter

### Step 5: Verify

Open `app/app.vue` and check:
- Bottom-right corner should say "Vue"
- Template section should have HTML highlighting
- Script section should have TypeScript highlighting

## Still Not Working?

### Check Language Mode
1. Open a `.vue` file
2. Click language mode in bottom-right corner
3. Select "Vue" from the list

### Reinstall Volar
1. Uninstall `Vue.volar`
2. Reload VSCode
3. Reinstall `Vue.volar`
4. Reload VSCode again

### Clear VSCode Cache
Close VSCode and delete:
- Windows: `%APPDATA%\Code\Cache`
- Mac: `~/Library/Application Support/Code/Cache`
- Linux: `~/.config/Code/Cache`

Then reopen VSCode.

---

## Quick Install Script

Copy and paste this in your terminal (if VSCode CLI is available):

```bash
# Install required extensions
code --install-extension Vue.volar
code --install-extension Vue.vscode-typescript-vue-plugin
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension antfu.iconify
code --install-extension formulahendry.auto-close-tag
code --install-extension formulahendry.auto-rename-tag

# Uninstall conflicting extensions
code --uninstall-extension octref.vetur
```

---

**After following these steps, syntax highlighting should work!**
