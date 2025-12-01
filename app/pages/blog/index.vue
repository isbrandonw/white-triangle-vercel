<template>
  <Motion
    initial="initial"
    in-view="animate"
    :in-view-options="{ once: true }"
    as-child
    :variants="{
      initial: { opacity: 0 },
      animate: {
        opacity: 1,
        transition: {
          when: 'beforeChildren',
          delayChildren: stagger(0.1),
        },
      },
    }"
  >
    <UiContainer class="py-16 lg:py-24">
      <!-- Centered header -->
      <!-- <div class="text-center">
        <Motion as="p" :variants="childVariant" class="mb-3 font-semibold text-primary">
          Welcome ❤️
        </Motion>
        <Motion
          as="h1"
          :variants="childVariant"
          class="mb-4 text-4xl font-semibold lg:mb-6 lg:text-5xl"
        >
          White Triangle Project:
        </Motion>
        <Motion as="p" :variants="childVariant" class="text-lg text-muted-foreground lg:text-xl">
          Exploring research, code, and creativity to expand our knowledge garden.
        </Motion>
      </div> -->
      <UiContainer>
        
      </UiContainer>
      <div class="flex justify-center">
        <Hero1 />
      </div>
      <!-- Featured blog image - Desktop -->
      <Motion
        v-if="featuredArticle"
        :variants="{
          initial: { opacity: 0, y: 30, scale: 0.95 },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              type: 'spring',
              stiffness: 200,
              damping: 25,
            },
          },
        }"
        :title="featuredArticle.title"
        class="mt-10 hidden h-60 w-full items-end overflow-hidden rounded-lg bg-cover drop-shadow lg:mt-24 lg:flex lg:h-[720px]"
        :style="{ backgroundImage: `url(${featuredArticle.image})` }"
      >
        <div
          class="w-full border-t border-white/10 bg-black/40 p-6 text-white backdrop-blur-2xl md:p-10"
        >
          <NuxtLink :to="`/blog/${featuredArticle.slug}`">
            <h2
              class="mb-2 text-xl font-semibold transition-colors hover:text-primary/80 md:text-2xl"
            >
              {{ featuredArticle.title }}
            </h2>
          </NuxtLink>
          <p class="text-sm md:text-base">
            {{ featuredArticle.description }}
          </p>
          <p class="mt-5 text-sm">Written by</p>
          <NuxtLink to="#">
            <div class="mt-2 flex items-center gap-3 transition-opacity hover:opacity-80">
              <UiAvatar
                class="ring-1 ring-white/20"
                :src="featuredArticle.authorImage"
              />
              <span>{{ featuredArticle.author }}</span>
            </div>
          </NuxtLink>
          <div class="mt-5 flex flex-wrap items-center gap-2">
            <UiBadge 
              v-for="category in featuredArticle.categories" 
              :key="category"
              class="border-white px-3 py-1 text-sm text-white" 
              variant="outline"
            >
              {{ category }}
            </UiBadge>
          </div>
        </div>
      </Motion>

      <!-- Featured blog - Mobile -->
      <Motion v-if="featuredArticle" :variants="childVariant" class="mt-16 mb-10 lg:hidden">
        <NuxtLink :to="`/blog/${featuredArticle.slug}`" class="block">
          <img
            :src="featuredArticle.image"
            :alt="featuredArticle.title"
            class="mb-5 h-[240px] w-full rounded-lg object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </NuxtLink>
        <UiBadge
          v-if="featuredArticle.categories?.[0] || featuredArticle.readTime"
          variant="outline"
          class="mb-2 border-ring/50 px-3 py-1 text-sm font-medium text-primary"
          >{{ featuredArticle.categories?.[0] }} <span v-if="featuredArticle.readTime" class="ml-1">{{ featuredArticle.readTime }}</span></UiBadge
        >
        <NuxtLink :to="`/blog/${featuredArticle.slug}`">
          <p class="mb-2 text-xl font-semibold transition-colors hover:text-primary lg:text-2xl">
            {{ featuredArticle.title }}
          </p>
        </NuxtLink>
        <p v-if="featuredArticle.description" class="mb-5 line-clamp-2 text-ellipsis text-muted-foreground">
          {{ featuredArticle.description }}
        </p>
        <div class="flex items-center">
          <UiAvatar
            v-if="featuredArticle.authorImage"
            :src="featuredArticle.authorImage"
            :alt="featuredArticle.author"
            class="mr-3 rounded-full bg-background shadow ring-1 ring-ring/30"
          />
          <div>
            <p v-if="featuredArticle.author" class="text-sm font-semibold">{{ featuredArticle.author }}</p>
            <p v-if="featuredArticle.date" class="text-sm text-muted-foreground">{{ formatDate(featuredArticle.date) }}</p>
          </div>
        </div>
      </Motion>

      <!-- Articles grid with sidebar -->
      <section class="mt-12 grid grid-cols-1 gap-y-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-8">
        <!-- Sidebar -->
        <Motion :variants="childVariant" class="col-span-full bg-background lg:col-span-4">
          <div class="sticky top-5">
            <UiInput v-model="searchQuery" placeholder="Search" type="search" />

            <p class="mt-5 font-semibold text-primary md:text-sm">Blog categories</p>
            <ul class="mt-5 flex flex-col gap-5 pl-2 font-medium md:text-sm">
              <Motion
                v-for="(category, index) in allCategories"
                :key="category"
                :variants="{
                  initial: { opacity: 0, x: -10 },
                  animate: {
                    opacity: 1,
                    x: 0,
                    transition: {
                      delay: index * 0.05,
                    },
                  },
                }"
                as="li"
              >
                <button 
                  class="transition-colors hover:text-primary"
                  :class="{ 'text-primary': selectedCategory === category }"
                  @click="selectedCategory = selectedCategory === category ? null : category"
                >
                  {{ category }}
                </button>
              </Motion>
            </ul>
          </div>
        </Motion>

        <!-- Articles grid -->
        <div class="col-span-full grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:col-span-8">
          <Motion
            v-for="(article, index) in filteredArticles"
            :key="article.slug"
            :variants="childVariant"
            :transition="{
              delay: index * 0.05,
            }"
          >
            <div>
              <NuxtLink :to="`/blog/${article.slug}`" class="block">
                <img
                  v-if="article.image"
                  :src="article.image"
                  :alt="article.title"
                  class="mb-5 h-[240px] w-full rounded-lg object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </NuxtLink>
              <UiBadge
                v-if="article.categories?.[0] || article.readTime"
                variant="outline"
                class="mb-2 border-ring/50 px-3 py-1 text-sm font-medium text-primary"
                >{{ article.categories?.[0] }} <span v-if="article.readTime" class="ml-1">{{ article.readTime }}</span></UiBadge
              >
              <NuxtLink :to="`/blog/${article.slug}`">
                <p
                  class="mb-2 text-xl font-semibold transition-colors hover:text-primary lg:text-2xl"
                >
                  {{ article.title }}
                </p>
              </NuxtLink>
              <p v-if="article.description" class="mb-5 line-clamp-2 text-ellipsis text-muted-foreground">
                {{ article.description }}
              </p>
              <div class="flex items-center">
                <UiAvatar
                  v-if="article.authorImage"
                  :src="article.authorImage"
                  :alt="article.author"
                  class="mr-3 rounded-full bg-background shadow ring-1 ring-ring/30"
                />
                <div>
                  <p v-if="article.author" class="text-sm font-semibold">{{ article.author }}</p>
                  <p v-if="article.date" class="text-sm text-muted-foreground">{{ formatDate(article.date) }}</p>
                </div>
              </div>
            </div>
          </Motion>
        </div>
      </section>
    </UiContainer>
  </Motion>
</template>

<script lang="ts" setup>
  import { stagger } from "motion-v";
  import type { MotionProps } from "motion-v";

  const childVariant: MotionProps["variants"] = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
      },
    },
  };

  const searchQuery = ref("");
  const selectedCategory = ref<string | null>(null);

  const { getArticles } = useBlog();
  const { data: articles } = await useAsyncData("blog-articles", () => getArticles());
  
  console.log('Articles loaded:', articles.value?.length);

  const featuredArticle = computed(() => 
    articles.value?.find((article) => article.featured)
  );

  const regularArticles = computed(() => 
    articles.value?.filter((article) => !article.featured) || []
  );

  const allCategories = computed(() => {
    const categories = new Set<string>();
    articles.value?.forEach((article) => {
      article.categories?.forEach((cat: string) => categories.add(cat));
    });
    return Array.from(categories).sort();
  });

  const filteredArticles = computed(() => {
    let filtered = regularArticles.value;

    if (selectedCategory.value) {
      // When a category is selected, include all articles (featured + regular)
      // so categories that only contain featured posts still show results.
      filtered = (articles.value || []).filter((article) =>
        article.categories?.includes(selectedCategory.value as string)
      );
    }

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      filtered = filtered.filter(
        (article) =>
          article.title?.toLowerCase().includes(query) ||
          article.description?.toLowerCase().includes(query)
      );
    }

    return filtered;
  });

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };
</script>
