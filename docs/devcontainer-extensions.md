# Dev Container Extensions

## Overview

The dev container is configured with essential VSCode extensions for Vue/Nuxt development. These extensions are automatically installed when the container is created.

## Installed Extensions

### Vue & Nuxt Development

1. **Vue - Official (Vue.volar)**
   - ID: `Vue.volar`
   - Official Vue language support
   - Syntax highlighting, IntelliSense, type checking
   - **Required** for Vue 3 development

2. **TypeScript Vue Plugin (Volar)**
   - ID: `Vue.vscode-typescript-vue-plugin`
   - Enhances TypeScript support in Vue files
   - Works with Volar for better type inference
   - **Required** for TypeScript in Vue

3. **Nuxt MDC**
   - ID: `Nuxt.mdc`
   - Markdown Components support for Nuxt
   - Useful for content-driven sites

### Styling & Formatting

4. **Tailwind CSS IntelliSense**
   - ID: `bradlc.vscode-tailwindcss`
   - Autocomplete for Tailwind classes
   - Color previews
   - Linting for class names
   - **Essential** for Tailwind development

5. **Prettier - Code Formatter**
   - ID: `esbenp.prettier-vscode`
   - Automatic code formatting
   - Consistent code style
   - Format on save enabled

### UI & Icons

6. **Iconify IntelliSense**
   - ID: `antfu.iconify`
   - Icon autocomplete and preview
   - Supports 100+ icon sets
   - Useful with `@nuxt/icon`

### HTML Helpers

7. **Auto Close Tag**
   - ID: `formulahendry.auto-close-tag`
   - Automatically closes HTML/XML tags
   - Works in Vue templates

8. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`
   - Automatically renames paired HTML/XML tags
   - Saves time when refactoring

### Version Control

9. **gitignore**
   - ID: `codezombiech.gitignore`
   - Language support for `.gitignore` files
   - Syntax highlighting

### Documentation

10. **Markdown Preview GitHub Styling**
    - ID: `bierner.markdown-preview-github-styles`
    - Preview markdown with GitHub styling
    - Better documentation preview

### Docker (Optional)

11. **Docker**
    - ID: `ms-azuretools.vscode-docker`
    - Docker file support
    - Container management
    - Can be removed if not using Docker

### Remote Development

12. **Remote - SSH**
    - ID: `ms-vscode-remote.remote-ssh`
    - SSH remote development support

13. **Remote - Containers**
    - ID: `ms-vscode-remote.remote-containers`
    - Dev container support

## Removed Extensions

These extensions were removed due to conflicts with Volar:

- ❌ **Vetur** (`octref.vetur`) - Conflicts with Volar, use Volar instead
- ❌ **Vue Helper** (`shenjiaolong.vue-helper`) - Redundant with Volar
- ❌ **Vue** (`znck.vue`) - Outdated, use Volar instead

## Important Notes

### Volar vs Vetur

**DO NOT** install both Volar and Vetur together. They conflict with each other.

- ✅ **Use Volar** for Vue 3 and Nuxt 3
- ❌ **Don't use Vetur** (it's for Vue 2)

### Takeover Mode

Volar Takeover Mode is enabled in workspace settings:

```json
"volar.takeOverMode.enabled": true
```

This means:
- Volar handles both `.vue` and `.ts` files
- Better performance
- Unified language server
- You should disable the built-in TypeScript extension

### Extension Settings

Key settings in `.vscode/settings.json`:

```json
{
  "files.associations": {
    "*.vue": "vue"
  },
  "[vue]": {
    "editor.defaultFormatter": "Vue.volar"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "volar.takeOverMode.enabled": true
}
```

## Rebuilding the Dev Container

If you need to rebuild the container to install new extensions:

### Using Gitpod CLI:
```bash
gitpod devcontainer rebuild
```

### Using VSCode:
1. Open Command Palette (`Ctrl+Shift+P`)
2. Type: `Dev Containers: Rebuild Container`
3. Press Enter

## Adding More Extensions

To add more extensions:

1. Edit `.devcontainer/devcontainer.json`
2. Add extension ID to the `extensions` array:
   ```json
   "vscode": {
     "extensions": [
       "publisher.extension-name"
     ]
   }
   ```
3. Rebuild the container

### Finding Extension IDs

1. Open VSCode Extensions panel
2. Click on an extension
3. Look for "Identifier" in the details
4. Format: `publisher.extension-name`

## Recommended Additional Extensions

Consider adding these based on your needs:

### Testing
- `vitest.explorer` - Vitest test explorer
- `ZixuanChen.vitest-explorer` - Alternative Vitest UI

### Linting
- `dbaeumer.vscode-eslint` - ESLint integration
- `stylelint.vscode-stylelint` - Stylelint for CSS

### Git
- `eamodio.gitlens` - Enhanced Git features
- `mhutchie.git-graph` - Git graph visualization

### Productivity
- `usernamehw.errorlens` - Inline error messages
- `christian-kohler.path-intellisense` - Path autocomplete
- `formulahendry.code-runner` - Run code snippets

### API Development
- `humao.rest-client` - REST API testing
- `rangav.vscode-thunder-client` - API client

## Troubleshooting

### Extensions Not Installing

1. Check internet connection
2. Rebuild container: `gitpod devcontainer rebuild`
3. Check extension ID is correct
4. Check extension is compatible with your VSCode version

### Volar Not Working

1. Make sure Vetur is not installed
2. Check Takeover Mode is enabled
3. Reload VSCode window
4. Check TypeScript version: Use workspace version

### Syntax Highlighting Missing

1. Check file association: `*.vue` → `vue`
2. Check language mode in bottom-right corner
3. Reload window: `Ctrl+Shift+P` → "Developer: Reload Window"

## Extension Conflicts

### Known Conflicts

- Volar ⚔️ Vetur (use only Volar)
- Multiple Vue extensions (use only Volar)
- Multiple TypeScript extensions (use Volar Takeover Mode)

### Resolving Conflicts

1. Uninstall conflicting extensions
2. Keep only Volar for Vue
3. Enable Takeover Mode
4. Reload VSCode

## Performance Tips

1. **Use Takeover Mode** - Single language server for better performance
2. **Disable unused extensions** - Only install what you need
3. **Use workspace TypeScript** - Better version compatibility
4. **Enable format on save** - Automatic formatting without manual action

## Resources

- [Volar Documentation](https://github.com/vuejs/language-tools)
- [Dev Containers Documentation](https://containers.dev/)
- [VSCode Extension Marketplace](https://marketplace.visualstudio.com/)

---

**Last Updated:** 2025-11-07  
**Maintained By:** Development Team
