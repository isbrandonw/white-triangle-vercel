// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
    compatibilityDate: '2025-12-01',
  },

  modules: [
    "@nuxtjs/color-mode",
    "motion-v/nuxt",
    "@vueuse/nuxt",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxtjs/mdc",
    "@nuxt/content",
    "@vee-validate/nuxt",
  ],

  components: {
    dirs: [
      {
        path: "~/components/Ui",
        prefix: "Ui",
        global: true,
      },
      {
        path: "~/components",
        global: true,
      },
    ],
  },

  imports: {
    imports: [
      {
        from: "tailwind-variants",
        name: "tv",
      },
      {
        from: "tailwind-variants",
        name: "VariantProps",
        type: true,
      },
    ],
  },

  css: ["~/assets/css/tailwind.css"],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  colorMode: {
    preference: "dark",
    fallback: "dark",
    storageKey: "ona-color-mode",
    classSuffix: "",
  },

  vite: {
    server: {
      allowedHosts: [".gitpod.dev"],
    },
  },
  content: {
    markdown: {
      remarkPlugins: [],
      rehypePlugins: [],
      // allow MDC-flavored markdown blocks
      // nuxt/content will parse standard Markdown; MDC code fences already used in repo
    },
  },

  runtimeConfig: {
    // Private keys (server-side only)
    linearApiKey: process.env.LINEAR_API_KEY || "",
    jiraBaseUrl: process.env.JIRA_BASE_URL || "",
    jiraEmail: process.env.JIRA_EMAIL || "",
    jiraApiToken: process.env.JIRA_API_TOKEN || "",
    jiraProjectKey: process.env.JIRA_PROJECT_KEY || "",
    confluenceBaseUrl: process.env.CONFLUENCE_BASE_URL || "",
    confluenceEmail: process.env.CONFLUENCE_EMAIL || "",
    confluenceApiToken: process.env.CONFLUENCE_API_TOKEN || "",
    confluenceSpaceKey: process.env.CONFLUENCE_SPACE_KEY || "",
  },
});
