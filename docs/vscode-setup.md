# VSCode Setup Guide for Vue Development

## Issue: No Syntax Highlighting in .vue Files

If you're not seeing syntax highlighting in `.vue` files, follow these steps:

## Step 1: Install Required Extensions

Install these extensions in VSCode:

### Essential Extensions

1. **Vue - Official (Vue.volar)**
   - Extension ID: `Vue.volar`
   - This is the official Vue Language Features extension
   - Provides syntax highlighting, IntelliSense, and more

2. **TypeScript Vue Plugin (Volar)**
   - Extension ID: `Vue.vscode-typescript-vue-plugin`
   - Enhances TypeScript support in Vue files

### Recommended Extensions

3. **Tailwind CSS IntelliSense**
   - Extension ID: `bradlc.vscode-tailwindcss`
   - Already in recommendations

4. **Prettier - Code formatter**
   - Extension ID: `esbenp.prettier-vscode`
   - Already in recommendations

5. **Iconify IntelliSense**
   - Extension ID: `antfu.iconify`
   - Already in recommendations

## Step 2: Enable Volar Takeover Mode

Volar Takeover Mode improves performance by using a single language server for both Vue and TypeScript.

### How to Enable:

1. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Type: `Extensions: Show Built-in Extensions`
3. Find `TypeScript and JavaScript Language Features`
4. Click the gear icon → `Disable (Workspace)`
5. Reload VSCode

**OR**

The setting is already configured in `.vscode/settings.json`:
```json
"volar.takeOverMode.enabled": true
```

## Step 3: Verify File Associations

The `.vscode/settings.json` file should have:

```json
{
  "files.associations": {
    "*.vue": "vue"
  }
}
```

✅ This is already configured in your project.

## Step 4: Reload VSCode

After installing extensions:

1. Open Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Type: `Developer: Reload Window`
3. Press Enter

## Step 5: Verify Syntax Highlighting

Open any `.vue` file (e.g., `app/app.vue`) and check:

- ✅ `<template>` section should have HTML syntax highlighting
- ✅ `<script>` section should have TypeScript/JavaScript highlighting
- ✅ `<style>` section should have CSS highlighting
- ✅ Tailwind classes should show IntelliSense

## Troubleshooting

### Problem: Still No Highlighting

**Solution 1: Check Language Mode**
1. Open a `.vue` file
2. Look at bottom-right corner of VSCode
3. Click on the language mode (should say "Vue")
4. If it says something else, select "Vue" from the list

**Solution 2: Reinstall Volar**
1. Uninstall `Vue.volar` extension
2. Reload VSCode
3. Reinstall `Vue.volar`
4. Reload VSCode again

**Solution 3: Clear VSCode Cache**
1. Close VSCode
2. Delete these folders:
   - `~/.vscode/extensions` (backup first!)
   - `~/.config/Code/Cache`
3. Reopen VSCode
4. Reinstall extensions

### Problem: Volar Not Working

**Check for Conflicts:**
- Make sure you don't have the old `Vetur` extension installed
- Vetur and Volar conflict with each other
- Uninstall Vetur if present

### Problem: TypeScript Errors in Vue Files

**Solution:**
1. Make sure `typescript` is installed:
   ```bash
   pnpm add -D typescript
   ```

2. Verify `tsconfig.json` exists (✅ already present)

3. Check TypeScript version in VSCode:
   - Open a `.vue` file
   - Look at bottom-right corner
   - Click on TypeScript version
   - Select "Use Workspace Version"

## VSCode Settings Explained

Here's what each setting in `.vscode/settings.json` does:

```json
{
  // File associations
  "files.associations": {
    "*.vue": "vue"  // Tells VSCode .vue files are Vue files
  },

  // Volar takeover mode for better performance
  "volar.takeOverMode.enabled": true,

  // Use workspace TypeScript version
  "typescript.tsdk": "node_modules/typescript/lib",

  // Vue-specific formatter
  "[vue]": {
    "editor.defaultFormatter": "Vue.volar"
  },

  // Helpful Vue hints
  "vue.inlayHints.missingProps": true,
  "vue.inlayHints.inlineHandlerLeading": true,
  "vue.inlayHints.optionsWrapper": true,
  "vue.server.hybridMode": true,

  // Tailwind IntelliSense in strings
  "editor.quickSuggestions": {
    "strings": "on"
  },

  // Tailwind class functions
  "tailwindCSS.classFunctions": [
    "tw",
    "clsx"
  ]
}
```

## Quick Install Commands

If you're using Gitpod or a terminal-based environment:

```bash
# Install extensions via command line (if supported)
code --install-extension Vue.volar
code --install-extension Vue.vscode-typescript-vue-plugin
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension antfu.iconify
```

## Expected Result

After setup, you should see:

### In `app/app.vue`:

```vue
<template>
  <!-- HTML tags in blue/purple -->
  <div class="...">
    <!-- Attributes in yellow/orange -->
    <h1 class="...">
      <!-- Text content in white -->
      White Triangle
    </h1>
  </div>
</template>

<script setup lang="ts">
// Keywords in purple: if, const, function, etc.
// Variables in light blue
// Strings in green/orange
// Comments in gray
</script>

<style scoped>
/* CSS properties in blue */
/* Values in orange/green */
</style>
```

## Additional Tips

### Enable Format on Save

Already configured:
```json
"editor.formatOnSave": true
```

### Tailwind IntelliSense

When typing classes, you should see:
- Autocomplete suggestions
- Color previews for color classes
- Documentation on hover

### Vue Component IntelliSense

When using components:
- Props autocomplete
- Event autocomplete
- Slot autocomplete

## Still Having Issues?

1. **Check VSCode Version**: Make sure you're using VSCode 1.80 or later
2. **Check Extension Versions**: Update all extensions to latest
3. **Check Workspace Trust**: Make sure workspace is trusted
4. **Check Output Panel**: View → Output → Select "Vue Language Server"

## Resources

- [Volar Documentation](https://github.com/vuejs/language-tools)
- [Vue 3 + TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)
- [Nuxt 3 Documentation](https://nuxt.com/docs)

---

**Last Updated:** 2025-11-07  
**Maintained By:** Development Team
