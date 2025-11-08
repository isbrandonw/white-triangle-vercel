<template>
  <UiContainer class="py-16 lg:py-24">
    <article v-if="article" class="mx-auto max-w-3xl">
      <!-- Header -->
      <div class="mb-8">
        <div class="mb-4 flex flex-wrap gap-2">
          <UiBadge
            v-for="category in article.categories"
            :key="category"
            variant="outline"
            class="border-ring/50 px-3 py-1 text-sm font-medium text-primary"
          >
            {{ category }}
          </UiBadge>
        </div>
        <h1 class="mb-4 text-4xl font-bold lg:text-5xl">
          {{ article.title }}
        </h1>
        <p v-if="article.description" class="text-xl text-muted-foreground">
          {{ article.description }}
        </p>
      </div>

      <!-- Author info -->
      <div class="mb-8 flex items-center justify-between border-y border-border py-6">
        <div class="flex items-center">
          <UiAvatar
            v-if="article.authorImage"
            :src="article.authorImage"
            :alt="article.author"
            class="mr-3 rounded-full bg-background shadow ring-1 ring-ring/30"
          />
          <div>
            <p v-if="article.author" class="font-semibold">{{ article.author }}</p>
            <p v-if="article.date" class="text-sm text-muted-foreground">
              {{ formatDate(article.date) }}
              <span v-if="article.readTime" class="ml-2">· {{ article.readTime }}</span>
            </p>
          </div>
        </div>
      </div>

      <!-- Featured image -->
      <img
        v-if="article.image"
        :src="article.image"
        :alt="article.title"
        class="mb-12 w-full rounded-lg object-cover"
      />

      <!-- Content -->
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <MDC :value="article.content" />
      </div>

      <!-- Back to blog -->
      <div class="mt-12 border-t border-border pt-8">
        <NuxtLink
          to="/blog"
          class="inline-flex items-center text-primary transition-colors hover:text-primary/80"
        >
          <Icon name="lucide:arrow-left" class="mr-2 h-4 w-4" />
          Back to all articles
        </NuxtLink>
      </div>
    </article>
  </UiContainer>
</template>

<script lang="ts" setup>
  const route = useRoute();
  const slug = route.params.slug as string;

  const { getArticleBySlug } = useBlog();
  const { data: article } = await useAsyncData(`blog-${slug}`, () => getArticleBySlug(slug));

  if (!article.value) {
    throw createError({
      statusCode: 404,
      message: "Article not found",
    });
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  useHead({
    title: article.value.title,
    meta: [
      { name: "description", content: article.value.description },
      { property: "og:title", content: article.value.title },
      { property: "og:description", content: article.value.description },
      { property: "og:image", content: article.value.image },
    ],
  });
</script>
