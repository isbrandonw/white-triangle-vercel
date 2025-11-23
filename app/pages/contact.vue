<template>
  <UiContainer>
    <div class="max-w-2xl mx-auto py-16">
      <h1 class="text-3xl font-bold mb-4">Contact</h1>
      <p class="text-muted-foreground mb-8">Have a question or want to work together? Send a message and I'll get back to you.</p>

      <form @submit.prevent="onSubmit" class="space-y-4">
        <!-- Honeypot (hidden) -->
        <input type="text" name="website" v-model="honeypot" autocomplete="off" tabindex="-1" class="hidden" />
        <!-- Timestamp -->
        <input type="hidden" name="ts" :value="ts" />

        <div>
          <UiLabel class="mb-1">Name</UiLabel>
          <UiInput v-model="form.name" name="name" placeholder="Your name" required />
          <p v-if="errors.name" class="text-sm text-destructive mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <UiLabel class="mb-1">Email</UiLabel>
          <UiInput v-model="form.email" name="email" type="email" placeholder="you@email.com" required />
          <p v-if="errors.email" class="text-sm text-destructive mt-1">{{ errors.email }}</p>
        </div>

        <div>
          <UiLabel class="mb-1">Subject</UiLabel>
          <UiInput v-model="form.subject" name="subject" placeholder="Subject" required />
          <p v-if="errors.subject" class="text-sm text-destructive mt-1">{{ errors.subject }}</p>
        </div>

        <div>
          <UiLabel class="mb-1">Message</UiLabel>
          <textarea
            v-model="form.message"
            name="message"
            rows="6"
            class="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            placeholder="Write your message..."
            required
          ></textarea>
          <p v-if="errors.message" class="text-sm text-destructive mt-1">{{ errors.message }}</p>
        </div>

        <div class="flex items-center gap-3">
          <UiButton :loading="submitting" type="submit" variant="default">Send Message</UiButton>
          <p v-if="success" class="text-sm text-green-600">Message sent — thank you!</p>
          <p v-if="submitError" class="text-sm text-destructive">{{ submitError }}</p>
        </div>
      </form>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const honeypot = ref('')
const ts = ref(0)

const errors = reactive({ name: '', email: '', subject: '', message: '' })
const submitting = ref(false)
const success = ref(false)
const submitError = ref('')

onMounted(() => {
  ts.value = Date.now()
})

function validate() {
  let ok = true
  errors.name = ''
  errors.email = ''
  errors.subject = ''
  errors.message = ''

  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
    ok = false
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!form.email || !emailRe.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
    ok = false
  }

  if (!form.subject || form.subject.trim().length < 2) {
    errors.subject = 'Please enter a subject.'
    ok = false
  }

  if (!form.message || form.message.trim().length < 6) {
    errors.message = 'Please enter a message (at least 6 characters).'
    ok = false
  }

  return ok
}

async function onSubmit() {
  submitError.value = ''
  success.value = false

  if (!validate()) return

  // If honeypot has value, skip submitting
  if (honeypot.value && honeypot.value.trim().length > 0) {
    submitError.value = 'Spam detected.'
    return
  }

  submitting.value = true
  try {
    const res = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
        website: honeypot.value,
        ts: ts.value
      }
    })

    if (res && (res as any).success) {
      success.value = true
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
    } else {
      submitError.value = (res as any)?.error || 'Something went wrong.'
    }
  } catch (err: any) {
    submitError.value = err?.data?.message || err?.message || 'Request failed.'
  } finally {
    submitting.value = false
  }
}
</script>
