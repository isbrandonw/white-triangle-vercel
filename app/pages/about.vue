<template>
  <div class="min-h-screen bg-background py-16">
    <UiContainer>
      <div class="max-w-4xl mx-auto space-y-12">
        <!-- Header Section -->
        <div class="text-center space-y-4">
          <h1 class="text-5xl font-bold text-foreground tracking-tight">
            About Us
          </h1>
          <p class="text-xl text-muted-foreground">
            Learn more about our mission, vision, and the team behind White Triangle
          </p>
        </div>

        <!-- Mission Section -->
        <section class="space-y-4">
          <h2 class="text-3xl font-semibold text-foreground">Our Mission</h2>
          <p class="text-lg text-muted-foreground leading-relaxed">
            At White Triangle, we believe in creating modern, minimalist, and elegant digital experiences. 
            Our mission is to deliver high-quality content and design that inspires and informs.
          </p>
        </section>

        <!-- Vision Section -->
        <section class="space-y-4">
          <h2 class="text-3xl font-semibold text-foreground">Our Vision</h2>
          <p class="text-lg text-muted-foreground leading-relaxed">
            We envision a digital landscape where simplicity meets sophistication. Through our dark-first 
            design philosophy, we aim to create experiences that are both beautiful and functional.
          </p>
        </section>

        <!-- Values Section -->
        <section class="space-y-6">
          <h2 class="text-3xl font-semibold text-foreground">Our Values</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <UiCard>
              <UiCardHeader>
                <UiCardTitle>Simplicity</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <p class="text-muted-foreground">
                  We believe in the power of minimalism and clean design to create impactful experiences.
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>Quality</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <p class="text-muted-foreground">
                  Every detail matters. We're committed to delivering excellence in everything we create.
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>Innovation</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <p class="text-muted-foreground">
                  We embrace modern technologies and design patterns to stay ahead of the curve.
                </p>
              </UiCardContent>
            </UiCard>

            <UiCard>
              <UiCardHeader>
                <UiCardTitle>Community</UiCardTitle>
              </UiCardHeader>
              <UiCardContent>
                <p class="text-muted-foreground">
                  We value our community and strive to create content that resonates and inspires.
                </p>
              </UiCardContent>
            </UiCard>
          </div>
        </section>

        <!-- CTA Section -->
        <section class="text-center space-y-6 pt-8">
          <h2 class="text-3xl font-semibold text-foreground">Get In Touch</h2>
          <p class="text-lg text-muted-foreground">
            Have questions or want to collaborate? We'd love to hear from you.
          </p>
          <div class="flex gap-4 justify-center">
            <UiButton size="lg">Contact Us</UiButton>
            <UiButton variant="outline" size="lg">Learn More</UiButton>
          </div>
        </section>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
// Set page metadata
useHead({
  title: 'About Us - White Triangle',
  meta: [
    {
      name: 'description',
      content: 'Learn more about White Triangle, our mission, vision, and values. Discover what drives us to create modern, minimalist digital experiences.',
    },
  ],
});
</script>
