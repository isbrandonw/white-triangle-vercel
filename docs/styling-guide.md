# White Triangle Styling Guide

## Design Philosophy

**Dark. Modern. Simple. Minimalist.**

This project follows a dark-first design approach inspired by shadcn/ui and Inspira UI. There is **no light mode** - only a carefully crafted dark theme that emphasizes content and minimizes visual noise.

## Color System

### Base Colors

All colors use HSL format for easy manipulation and consistency:

```css
--background: 0 0% 3.9%;        /* Deep dark background */
--foreground: 0 0% 98%;         /* Almost white text */
--muted: 0 0% 14.9%;            /* Subtle backgrounds */
--muted-foreground: 0 0% 63.9%; /* Secondary text */
--border: 0 0% 14.9%;           /* Subtle borders */
```

### Semantic Colors

```css
--primary: 0 0% 98%;            /* Primary actions (white) */
--secondary: 0 0% 14.9%;        /* Secondary actions (dark gray) */
--accent: 0 0% 14.9%;           /* Accent elements */
--destructive: 0 62.8% 30.6%;   /* Destructive actions (red) */
```

### Usage in Components

```vue
<template>
  <!-- Background -->
  <div class="bg-background text-foreground">
    
    <!-- Card with border -->
    <div class="bg-card border border-border rounded-lg p-6">
      <h2 class="text-foreground">Title</h2>
      <p class="text-muted-foreground">Description</p>
    </div>

    <!-- Primary button -->
    <button class="bg-primary text-primary-foreground">
      Click me
    </button>
  </div>
</template>
```

## Typography

### Font Stack

The project uses system fonts for optimal performance:

```css
font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 
             "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

### Font Sizes

Use Tailwind's default scale:

```vue
<h1 class="text-5xl font-bold">Main Heading</h1>
<h2 class="text-4xl font-bold">Section Heading</h2>
<h3 class="text-3xl font-semibold">Subsection</h3>
<p class="text-base">Body text</p>
<small class="text-sm text-muted-foreground">Small text</small>
```

### Font Weights

- `font-normal` (400) - Body text
- `font-medium` (500) - Emphasized text
- `font-semibold` (600) - Subheadings
- `font-bold` (700) - Headings
- `font-extrabold` (800) - Hero text

## Spacing

Follow the 8px grid system using Tailwind's spacing scale:

```vue
<!-- Padding -->
<div class="p-4">   <!-- 16px -->
<div class="p-6">   <!-- 24px -->
<div class="p-8">   <!-- 32px -->

<!-- Margin -->
<div class="mt-4">  <!-- margin-top: 16px -->
<div class="mb-6">  <!-- margin-bottom: 24px -->

<!-- Gap (for flex/grid) -->
<div class="flex gap-4">  <!-- 16px gap -->
<div class="grid gap-6">  <!-- 24px gap -->
```

## Border Radius

Consistent rounded corners using CSS variables:

```css
--radius: 0.5rem; /* 8px */
```

```vue
<div class="rounded-sm">  <!-- calc(var(--radius) - 4px) = 4px -->
<div class="rounded-md">  <!-- calc(var(--radius) - 2px) = 6px -->
<div class="rounded-lg">  <!-- var(--radius) = 8px -->
```

## Animations

### Built-in Utilities

```vue
<!-- Fade in on mount -->
<div class="fade-in">Content</div>

<!-- Slide up animation -->
<div class="slide-up">Content</div>

<!-- Animated gradient background -->
<div class="animated-gradient">Content</div>
```

### Tailwind Animations

```vue
<!-- Fade in -->
<div class="animate-fade-in">Content</div>

<!-- Slide from directions -->
<div class="animate-slide-in-from-top">Content</div>
<div class="animate-slide-in-from-bottom">Content</div>
<div class="animate-slide-in-from-left">Content</div>
<div class="animate-slide-in-from-right">Content</div>

<!-- Zoom -->
<div class="animate-zoom-in">Content</div>
```

## Component Patterns

### Cards

```vue
<template>
  <div class="bg-card border border-border rounded-lg p-6 card-hover">
    <h3 class="text-xl font-semibold mb-2">Card Title</h3>
    <p class="text-muted-foreground">Card description</p>
  </div>
</template>
```

### Buttons

Use ui-thing Button component:

```vue
<template>
  <UiButton>Default</UiButton>
  <UiButton variant="secondary">Secondary</UiButton>
  <UiButton variant="outline">Outline</UiButton>
  <UiButton variant="ghost">Ghost</UiButton>
  <UiButton variant="destructive">Delete</UiButton>
</template>
```

### Links

```vue
<template>
  <a href="#" class="link">Standard link</a>
  <a href="#" class="text-muted-foreground hover:text-foreground transition-colors">
    Subtle link
  </a>
</template>
```

### Forms

```vue
<template>
  <div class="space-y-4">
    <div>
      <label class="text-sm font-medium mb-2 block">Label</label>
      <input 
        type="text" 
        class="w-full bg-input border border-border rounded-md px-3 py-2 
               focus:outline-none focus:ring-2 focus:ring-ring"
        placeholder="Enter text..."
      />
    </div>
  </div>
</template>
```

## Special Effects

### Glass Morphism

```vue
<div class="glass p-6 rounded-lg">
  Semi-transparent with backdrop blur
</div>
```

### Glow Effect

```vue
<div class="glow p-6 rounded-lg">
  Subtle glow around element
</div>
```

### Gradient Text

```vue
<h1 class="gradient-text text-4xl font-bold">
  Gradient Text
</h1>
```

## Scrollbar Styling

Custom dark scrollbars are automatically applied:

```css
/* Webkit browsers (Chrome, Safari, Edge) */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: hsl(var(--background));
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--muted));
  border-radius: 4px;
}

/* Firefox */
* {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--muted)) hsl(var(--background));
}
```

## Focus States

All interactive elements have consistent focus styles:

```css
*:focus-visible {
  outline: none;
  ring: 2px solid hsl(var(--ring));
  ring-offset: 2px;
  ring-offset-color: hsl(var(--background));
}
```

## Selection Styles

Text selection has a subtle highlight:

```css
::selection {
  background: hsl(var(--primary) / 0.2);
  color: hsl(var(--foreground));
}
```

## Responsive Design

Use Tailwind's responsive prefixes:

```vue
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <!-- Mobile: 1 column -->
    <!-- Tablet: 2 columns -->
    <!-- Desktop: 3 columns -->
  </div>

  <h1 class="text-3xl md:text-4xl lg:text-5xl">
    <!-- Responsive text sizes -->
  </h1>
</template>
```

### Breakpoints

```
sm: 640px   - Small devices
md: 768px   - Medium devices
lg: 1024px  - Large devices
xl: 1280px  - Extra large devices
2xl: 1536px - 2X large devices
```

## Container

Use the container utility for consistent max-width:

```vue
<template>
  <div class="container mx-auto px-4">
    <!-- Max width: 1400px, centered, with padding -->
  </div>
</template>
```

## Best Practices

### DO ✅

- Use semantic color variables (`bg-background`, `text-foreground`)
- Maintain consistent spacing (4px, 8px, 16px, 24px, 32px)
- Use Tailwind utilities over custom CSS
- Keep animations subtle and purposeful
- Test on different screen sizes
- Use the `container` class for content width
- Apply `antialiased` for better text rendering

### DON'T ❌

- Use hardcoded color values (`bg-gray-900`)
- Mix spacing scales inconsistently
- Add light mode styles (project is dark-only)
- Overuse animations
- Create custom CSS when Tailwind utilities exist
- Forget focus states on interactive elements
- Use `!important` unless absolutely necessary

## Code Style

### Component Structure

```vue
<template>
  <!-- Template code -->
</template>

<script lang="ts" setup>
// Script code
</script>

<style scoped>
/* Only if absolutely necessary */
/* Prefer Tailwind utilities */
</style>
```

### Naming Conventions

- Components: `PascalCase` (e.g., `BlogPost.vue`)
- Props: `camelCase` (e.g., `postTitle`)
- CSS classes: `kebab-case` (e.g., `card-hover`)
- Files: `PascalCase` for components, `kebab-case` for utilities

## Examples

### Hero Section

```vue
<template>
  <section class="min-h-screen flex items-center justify-center bg-background">
    <div class="container max-w-4xl px-4">
      <div class="text-center space-y-8 fade-in">
        <h1 class="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
          Your Heading
        </h1>
        <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your description text goes here
        </p>
        <div class="flex gap-4 justify-center">
          <UiButton size="lg">Get Started</UiButton>
          <UiButton variant="outline" size="lg">Learn More</UiButton>
        </div>
      </div>
    </div>
  </section>
</template>
```

### Content Card

```vue
<template>
  <article class="bg-card border border-border rounded-lg p-6 card-hover">
    <h2 class="text-2xl font-semibold mb-4">Article Title</h2>
    <p class="text-muted-foreground mb-4">
      Article excerpt or description goes here...
    </p>
    <a href="#" class="link text-sm">Read more →</a>
  </article>
</template>
```

### Grid Layout

```vue
<template>
  <div class="container mx-auto px-4 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="item in items" :key="item.id" 
           class="bg-card border border-border rounded-lg p-6">
        <!-- Card content -->
      </div>
    </div>
  </div>
</template>
```

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Inspira UI](https://inspira-ui.com/)
- [Radix Vue](https://www.radix-vue.com/)

---

**Last Updated:** 2025-11-07  
**Maintained By:** Development Team
