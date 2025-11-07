# Component Structure Guide

## Directory Structure

```
components/
└── Ui/                    # UI components from ui-thing
    ├── Button.vue         # Single-file components
    ├── Input.vue
    ├── Label.vue
    ├── Badge.vue
    ├── Container.vue
    ├── Avatar/            # Multi-file components
    │   ├── Avatar.vue
    │   ├── AvatarImage.vue
    │   └── AvatarFallback.vue
    └── Card/
        ├── Card.vue
        ├── CardHeader.vue
        ├── CardTitle.vue
        ├── CardDescription.vue
        ├── CardContent.vue
        └── CardFooter.vue
```

## Where to Add Components

### ✅ YES - Add to `components/Ui/`

**UI components from ui-thing:**
- All components installed via `pnpm dlx ui-thing@latest add <component>`
- Reusable UI primitives (buttons, inputs, cards, etc.)
- Components that follow shadcn/ui patterns

**Examples:**
```
components/Ui/Button.vue
components/Ui/Input.vue
components/Ui/Dialog/Dialog.vue
components/Ui/Dropdown/DropdownMenu.vue
```

### ❌ NO - Don't add to `components/Ui/`

**Application-specific components:**
- Page-specific components
- Business logic components
- Layout components
- Feature components

**These should go in:**
```
components/
├── Ui/              # UI primitives only
├── layout/          # Layout components
│   ├── Header.vue
│   ├── Footer.vue
│   └── Sidebar.vue
├── blog/            # Blog-specific components
│   ├── BlogPost.vue
│   └── BlogList.vue
└── common/          # Common app components
    ├── Logo.vue
    └── Navigation.vue
```

## Component Naming

### Ui Components (from ui-thing)

**Single-file components:**
```
components/Ui/Button.vue       → <UiButton>
components/Ui/Input.vue        → <UiInput>
components/Ui/Badge.vue        → <UiBadge>
```

**Multi-file components:**
```
components/Ui/Card/Card.vue              → <UiCard>
components/Ui/Card/CardHeader.vue        → <UiCardHeader>
components/Ui/Card/CardContent.vue       → <UiCardContent>

components/Ui/Dialog/Dialog.vue          → <UiDialog>
components/Ui/Dialog/DialogTrigger.vue   → <UiDialogTrigger>
components/Ui/Dialog/DialogContent.vue   → <UiDialogContent>
```

### Application Components

**Feature components:**
```
components/blog/BlogPost.vue       → <BlogPost>
components/blog/BlogList.vue       → <BlogList>
```

**Layout components:**
```
components/layout/Header.vue       → <LayoutHeader>
components/layout/Footer.vue       → <LayoutFooter>
```

**Common components:**
```
components/common/Logo.vue         → <CommonLogo>
components/common/Navigation.vue   → <CommonNavigation>
```

## Auto-Import

Nuxt automatically imports components based on their path:

```vue
<template>
  <!-- UI components -->
  <UiButton>Click me</UiButton>
  <UiCard>
    <UiCardHeader>
      <UiCardTitle>Title</UiCardTitle>
    </UiCardHeader>
    <UiCardContent>
      Content here
    </UiCardContent>
  </UiCard>

  <!-- App components -->
  <BlogPost :post="post" />
  <LayoutHeader />
</template>

<script setup>
// No imports needed! Nuxt auto-imports them
</script>
```

## Adding New UI Components

### Using ui-thing CLI

```bash
# Add a single component
pnpm dlx ui-thing@latest add button

# Add multiple components
pnpm dlx ui-thing@latest add dialog dropdown-menu tabs

# List available components
pnpm dlx ui-thing@latest add --help
```

This automatically adds components to `components/Ui/`

### Manual Addition

If creating custom UI components:

1. **Single-file component:**
   ```
   components/Ui/MyComponent.vue
   ```

2. **Multi-file component:**
   ```
   components/Ui/MyComponent/
   ├── MyComponent.vue
   ├── MyComponentHeader.vue
   └── MyComponentContent.vue
   ```

## Component Guidelines

### UI Components (in `components/Ui/`)

**Should:**
- ✅ Be reusable across the app
- ✅ Have no business logic
- ✅ Accept props for customization
- ✅ Follow shadcn/ui patterns
- ✅ Use Tailwind classes
- ✅ Be presentational only

**Should NOT:**
- ❌ Fetch data
- ❌ Have app-specific logic
- ❌ Import from stores
- ❌ Have hardcoded content

**Example:**
```vue
<!-- ✅ GOOD: Reusable UI component -->
<template>
  <button :class="buttonClasses">
    <slot />
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}>()

const buttonClasses = computed(() => {
  // Styling logic only
})
</script>
```

```vue
<!-- ❌ BAD: Business logic in UI component -->
<template>
  <button @click="submitForm">
    Submit
  </button>
</template>

<script setup>
// Don't do this in Ui components!
const submitForm = async () => {
  await fetch('/api/submit', { ... })
}
</script>
```

### Application Components

**Should:**
- ✅ Contain business logic
- ✅ Fetch data
- ✅ Use UI components
- ✅ Be feature-specific

**Example:**
```vue
<!-- ✅ GOOD: Application component -->
<template>
  <UiCard>
    <UiCardHeader>
      <UiCardTitle>{{ post.title }}</UiCardTitle>
    </UiCardHeader>
    <UiCardContent>
      {{ post.excerpt }}
    </UiCardContent>
    <UiCardFooter>
      <UiButton @click="readMore">Read More</UiButton>
    </UiCardFooter>
  </UiCard>
</template>

<script setup lang="ts">
const props = defineProps<{
  post: Post
}>()

const readMore = () => {
  navigateTo(`/blog/${props.post.slug}`)
}
</script>
```

## Recommended Structure

```
components/
├── Ui/                      # UI primitives (from ui-thing)
│   ├── Button.vue
│   ├── Input.vue
│   ├── Card/
│   └── Dialog/
│
├── layout/                  # Layout components
│   ├── AppHeader.vue
│   ├── AppFooter.vue
│   ├── AppSidebar.vue
│   └── AppContainer.vue
│
├── blog/                    # Blog feature
│   ├── BlogPost.vue
│   ├── BlogList.vue
│   ├── BlogCard.vue
│   └── BlogAuthor.vue
│
├── common/                  # Common app components
│   ├── Logo.vue
│   ├── Navigation.vue
│   ├── SearchBar.vue
│   └── ThemeToggle.vue
│
└── forms/                   # Form components
    ├── LoginForm.vue
    ├── SignupForm.vue
    └── ContactForm.vue
```

## Usage Examples

### Using UI Components

```vue
<template>
  <div class="container">
    <!-- Simple button -->
    <UiButton>Click me</UiButton>

    <!-- Button with props -->
    <UiButton variant="outline" size="lg">
      Large Outline Button
    </UiButton>

    <!-- Card with multiple sub-components -->
    <UiCard>
      <UiCardHeader>
        <UiCardTitle>Card Title</UiCardTitle>
        <UiCardDescription>Card description</UiCardDescription>
      </UiCardHeader>
      <UiCardContent>
        <p>Card content goes here</p>
      </UiCardContent>
      <UiCardFooter>
        <UiButton>Action</UiButton>
      </UiCardFooter>
    </UiCard>

    <!-- Input with label -->
    <div>
      <UiLabel for="email">Email</UiLabel>
      <UiInput id="email" type="email" placeholder="Enter email" />
    </div>
  </div>
</template>
```

### Composing Application Components

```vue
<template>
  <LayoutHeader />
  
  <main class="container py-12">
    <BlogList :posts="posts" />
  </main>
  
  <LayoutFooter />
</template>

<script setup lang="ts">
const { data: posts } = await useFetch('/api/posts')
</script>
```

## Best Practices

1. **Keep UI components pure** - No business logic
2. **Use composition** - Combine UI components in app components
3. **Follow naming conventions** - `Ui` prefix for UI components
4. **Organize by feature** - Group related app components
5. **Document props** - Use TypeScript for prop types
6. **Keep it simple** - One component, one responsibility

## Summary

**Quick Answer:**
- ✅ **YES** - Add ui-thing components to `components/Ui/`
- ✅ **YES** - Use `pnpm dlx ui-thing@latest add <component>`
- ❌ **NO** - Don't add app-specific components to `components/Ui/`
- ✅ **YES** - Create separate directories for app components

---

**Last Updated:** 2025-11-07  
**Maintained By:** Development Team
