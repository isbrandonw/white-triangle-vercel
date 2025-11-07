<template>
  <div class="min-h-screen flex items-center justify-center bg-background">
    <div class="text-center space-y-6">
      <h1 class="text-4xl font-bold text-foreground">Welcome to Nuxt 4!</h1>
      <p class="text-muted-foreground">With ui-thing components ready to use</p>
      <div class="flex gap-4 justify-center flex-wrap">
        <UiButton>Default Button</UiButton>
        <UiButton variant="secondary">Secondary</UiButton>
        <UiButton variant="outline">Outline</UiButton>
        <UiButton variant="destructive">Destructive</UiButton>
        <UiButton variant="ghost">Ghost</UiButton>
      </div>
    </div>
  </div>
</template>
