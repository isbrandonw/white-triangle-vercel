<template>
  <div class="dark min-h-screen flex items-center justify-center bg-background">
    <div class="container max-w-4xl px-4">
      <div class="text-center space-y-8 fade-in">
        <div class="space-y-4">
          <h1 class="text-5xl font-bold text-foreground tracking-tight">
            White Triangle
          </h1>
          <p class="text-xl text-muted-foreground">
            Modern. Simple. Minimalist.
          </p>
        </div>

        <div class="flex gap-4 justify-center flex-wrap">
          <UiButton>Default Button</UiButton>
          <UiButton variant="secondary">Secondary</UiButton>
          <UiButton variant="outline">Outline</UiButton>
          <UiButton variant="destructive">Destructive</UiButton>
          <UiButton variant="ghost">Ghost</UiButton>
        </div>

        <div class="mt-12 p-6 rounded-lg border border-border bg-card card-hover">
          <h2 class="text-2xl font-semibold mb-4">Dark-First Design</h2>
          <p class="text-muted-foreground">
            Built with shadcn-inspired components and a dark-only theme.
            No light mode, just pure minimalist aesthetics.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

// Ensure dark mode is always set (enforced by color-mode module config)
colorMode.preference = 'dark'
</script>
