<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'

const services = [
  {
    title: 'Customer support automation',
    desc: '24/7 FAQ + handoff to a human when needed. Reduce response time and keep customers happy.',
    icon: 'i-lucide-headset'
  },
  {
    title: 'Lead capture & follow‑ups',
    desc: 'Turn WhatsApp/website enquiries into a clean pipeline with reminders, tagging, and auto-replies.',
    icon: 'i-lucide-user-round-search'
  },
  {
    title: 'Ops & reporting',
    desc: 'Automate repetitive admin: data entry, weekly reports, invoice reminders, and simple approvals.',
    icon: 'i-lucide-bar-chart-3'
  },
  {
    title: 'AI copilots for teams',
    desc: 'Internal knowledge search, SOP helpers, and drafting tools—built around your business data.',
    icon: 'i-lucide-bot'
  }
]

const steps = [
  { title: 'Discover', desc: 'We map your workflow and pick the highest-ROI automation to start with.' },
  { title: 'Build', desc: 'We implement the automation with clear guardrails, logging, and handoff paths.' },
  { title: 'Launch', desc: 'We roll out, train your team, and measure time saved and conversion lift.' },
  { title: 'Improve', desc: 'We iterate monthly based on results and new opportunities.' }
]

const faqs = [
  {
    label: 'How long does it take to launch?',
    content: 'Most small automations go live in 3–10 days. Bigger integrations take 2–4 weeks.'
  },
  {
    label: 'Do you work with WhatsApp?',
    content:
      'Yes. We can set up WhatsApp-first flows for lead capture, support, and follow-ups. Exact approach depends on your tools and budget.'
  },
  {
    label: 'Is my data safe?',
    content:
      'We follow least-privilege access, store only what is needed, and can deploy with your preferred security constraints.'
  },
  {
    label: 'What does it cost?',
    content:
      `We usually start with a small fixed-scope pilot, then move to a monthly improvement plan. Share your goals and we'll propose options.`
  }
]

const testimonials = [
  {
    quote:
      'Charles quickly understood our stack, tightened our security posture, and helped us automate the boring work so the team could focus on shipping.',
    name: 'Co‑Founder & CMO',
    company: 'Confidios Labs'
  },
  {
    quote:
      'He is incredibly courteous, friendly, and always ready to help. His balance of strong technical standards with a positive attitude sets an excellent example.',
    name: 'Leadership feedback',
    company: 'Security & DevOps'
  },
  {
    quote:
      'From vulnerability analysis to CI/CD and observability, Charles connects the dots between infrastructure, security, and business outcomes.',
    name: 'Engineering partner',
    company: 'DevOps & Security'
  }
]

function scrollTo(hash: string) {
  if (process.client) {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div class="hero-glow">
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-grid opacity-60" />

      <UContainer class="relative py-14 md:py-20">
        <div class="grid items-center gap-10 md:grid-cols-2">
          <div class="space-y-6">
            <div class="flex flex-wrap items-center gap-2">
              <UBadge color="primary" variant="soft">Charles Kaberere</UBadge>
              <UBadge color="neutral" variant="soft">Security &amp; DevOps Engineer</UBadge>
              <UBadge color="neutral" variant="soft">Nairobi, Kenya</UBadge>
            </div>

            <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Security, DevOps &amp; AI automation that actually ships.
            </h1>
            <p class="text-base text-slate-600 dark:text-slate-300 md:text-lg">
              I help teams harden their infrastructure and automate real work&mdash;from SecOps and observability to feedback apps and AI‑powered workflows.
            </p>

            <div class="flex flex-wrap gap-3">
              <UButton color="primary" size="lg" @click="scrollTo('#contact')">
                Work with me
              </UButton>
              <UButton color="neutral" variant="soft" size="lg" @click="scrollTo('#services')">
                See what I build
              </UButton>
            </div>

            <div class="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
              <div class="flex items-center gap-2">
                <span class="inline-flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">Sec</span>
                <span>Security‑first mindset</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="inline-flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">Fast</span>
                <span>Start small, ship fast</span>
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <div class="surface rounded-2xl p-5">
              <div class="flex items-center justify-between">
                <div class="text-sm font-medium">Automation dashboard</div>
                <UBadge color="primary" variant="soft">Live</UBadge>
              </div>
              <div class="mt-4 grid gap-3 sm:grid-cols-2">
                <UCard class="shadow-none">
                  <template #header>
                    <div class="flex items-center justify-between">
                      <div class="text-sm font-medium">Support</div>
                      <span class="text-xs font-semibold text-emerald-500">24/7</span>
                    </div>
                  </template>
                  <div class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <div class="flex items-center justify-between">
                      <span>Auto replies</span><span class="text-slate-950 dark:text-slate-50">On</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span>Handoff</span><span class="text-slate-950 dark:text-slate-50">Smart</span>
                    </div>
                  </div>
                </UCard>

                <UCard class="shadow-none">
                  <template #header>
                    <div class="flex items-center justify-between">
                      <div class="text-sm font-medium">Leads</div>
                      <span class="text-xs font-semibold text-emerald-500">Pipeline</span>
                    </div>
                  </template>
                  <div class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <div class="flex items-center justify-between">
                      <span>New today</span><span class="text-slate-950 dark:text-slate-50">+12</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span>Follow‑ups</span><span class="text-slate-950 dark:text-slate-50">Queued</span>
                    </div>
                  </div>
                </UCard>

                <UCard class="shadow-none sm:col-span-2">
                  <template #header>
                    <div class="flex items-center justify-between">
                      <div class="text-sm font-medium">This week's impact</div>
                      <span class="text-xs font-semibold text-emerald-500">Trend</span>
                    </div>
                  </template>
                  <div class="grid gap-3 sm:grid-cols-3">
                    <div class="rounded-xl border border-slate-200/60 p-3 dark:border-slate-800/60">
                      <div class="text-xs text-slate-600 dark:text-slate-300">Hours saved</div>
                      <div class="mt-1 text-2xl font-semibold">18.5</div>
                    </div>
                    <div class="rounded-xl border border-slate-200/60 p-3 dark:border-slate-800/60">
                      <div class="text-xs text-slate-600 dark:text-slate-300">Leads captured</div>
                      <div class="mt-1 text-2xl font-semibold">47</div>
                    </div>
                    <div class="rounded-xl border border-slate-200/60 p-3 dark:border-slate-800/60">
                      <div class="text-xs text-slate-600 dark:text-slate-300">SLA met</div>
                      <div class="mt-1 text-2xl font-semibold">96%</div>
                    </div>
                  </div>
                </UCard>
              </div>
            </div>

            <div class="grid gap-3 sm:grid-cols-2">
              <div class="surface rounded-2xl p-4">
                <div class="flex items-center gap-2 text-sm font-medium">
                  <span class="inline-flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">Fit</span>
                  <span>Built around your tools</span>
                </div>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Google Workspace, Sheets, CRMs, websites, email, and chat—integrations designed for your budget.
                </p>
              </div>
              <div class="surface rounded-2xl p-4">
                <div class="flex items-center gap-2 text-sm font-medium">
                  <span class="inline-flex size-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">Fast</span>
                  <span>Quick wins first</span>
                </div>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Start with a pilot automation, prove impact, then expand step by step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section id="services" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="mb-8 flex items-end justify-between gap-6">
          <div class="space-y-2">
            <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">What we automate</h2>
            <p class="text-slate-600 dark:text-slate-300">High-impact systems you can actually run day to day.</p>
          </div>
          <UButton color="neutral" variant="soft" @click="scrollTo('#contact')">
            Tell us your workflow
          </UButton>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <UCard
            v-for="s in services"
            :key="s.title"
            class="group transition hover:-translate-y-0.5 hover:shadow-sm"
          >
            <template #header>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-slate-200/60 dark:ring-slate-800/60 text-emerald-500 text-xs font-semibold">
                    {{ s.title.split(' ')[0] }}
                  </span>
                  <div class="font-medium">{{ s.title }}</div>
                </div>
                <span class="text-xs text-slate-400">→</span>
              </div>
            </template>
            <p class="text-sm text-slate-600 dark:text-slate-300">{{ s.desc }}</p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <section id="process" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="mb-8 space-y-2">
          <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">How it works</h2>
          <p class="text-slate-600 dark:text-slate-300">Clear steps, fast delivery, and results you can measure.</p>
        </div>

        <div class="grid gap-4 md:grid-cols-4">
          <UCard v-for="(st, idx) in steps" :key="st.title" class="shadow-none">
            <template #header>
              <div class="flex items-center justify-between">
                <UBadge color="neutral" variant="soft">Step {{ idx + 1 }}</UBadge>
                <span class="text-xs text-slate-400">→</span>
              </div>
              <div class="mt-3 text-base font-medium">{{ st.title }}</div>
            </template>
            <p class="text-sm text-slate-600 dark:text-slate-300">{{ st.desc }}</p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <section id="projects" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="mb-8 space-y-2">
          <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Featured projects</h2>
          <p class="text-slate-600 dark:text-slate-300">A few things I&apos;ve built and shipped.</p>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <UCard class="shadow-none">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-medium">Secagent</div>
                <UBadge color="primary" variant="soft">In progress</UBadge>
              </div>
            </template>
            <p class="text-sm text-slate-600 dark:text-slate-300">
              An offensive security assistant to help organisations stay aligned with regulations like GDPR and Kenya&apos;s
              Data Protection Act by continuously mapping exposures and gaps.
            </p>
          </UCard>

          <UCard class="shadow-none">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-medium">My Maoni App</div>
                <UBadge color="neutral" variant="soft">Laravel &amp; Vue 3</UBadge>
              </div>
            </template>
            <p class="text-sm text-slate-600 dark:text-slate-300">
              A feedback management system where students and lecturers rate class experiences, with real‑time
              visualisation to surface actionable insights.
            </p>
          </UCard>

          <UCard class="shadow-none">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-medium">Home SOC &amp; Malware Lab</div>
                <UBadge color="neutral" variant="soft">Hands‑on lab</UBadge>
              </div>
            </template>
            <p class="text-sm text-slate-600 dark:text-slate-300">
              A home security stack using firewalls, Wazuh, Splunk, IRIS‑DFIR, and isolated malware sandboxes to
              practice detection, incident response, and reverse engineering.
            </p>
          </UCard>

          <UCard class="shadow-none">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-medium">Bug bounty &amp; research</div>
                <UBadge color="neutral" variant="soft">Ongoing</UBadge>
              </div>
            </template>
            <p class="text-sm text-slate-600 dark:text-slate-300">
              Continuous vulnerability research on platforms like HackerOne and intigriti, focusing on enumeration,
              attack surface mapping, and responsible disclosure.
            </p>
          </UCard>
        </div>
      </UContainer>
    </section>

    <section id="results" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="grid gap-10 md:grid-cols-2 md:items-center">
          <div class="space-y-3">
            <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Proof you can feel</h2>
            <p class="text-slate-600 dark:text-slate-300">
              Our goal is not "AI for AI's sake"—it's fewer missed leads, faster service, and less admin.
            </p>
          </div>

          <div class="grid gap-4 sm:grid-cols-3">
            <div class="surface rounded-2xl p-4">
              <div class="text-xs text-slate-600 dark:text-slate-300">Time saved</div>
              <div class="mt-2 text-2xl font-semibold">10–25 hrs/wk</div>
              <div class="mt-1 text-xs text-slate-600 dark:text-slate-300">Across security &amp; ops work</div>
            </div>
            <div class="surface rounded-2xl p-4">
              <div class="text-xs text-slate-600 dark:text-slate-300">Faster replies</div>
              <div class="mt-2 text-2xl font-semibold">Minutes</div>
              <div class="mt-1 text-xs text-slate-600 dark:text-slate-300">For incidents &amp; support</div>
            </div>
            <div class="surface rounded-2xl p-4">
              <div class="text-xs text-slate-600 dark:text-slate-300">Cleaner pipeline</div>
              <div class="mt-2 text-2xl font-semibold">Less leakage</div>
              <div class="mt-1 text-xs text-slate-600 dark:text-slate-300">In funnels &amp; pipelines</div>
            </div>
          </div>
        </div>

        <div class="mt-10">
          <div class="mb-4 flex items-center justify-between">
            <div class="text-sm font-medium">What clients say</div>
            <div class="text-xs text-slate-600 dark:text-slate-300">Swipe</div>
          </div>

          <ClientOnly>
            <Swiper
              :modules="[]"
              :slides-per-view="1.05"
              :space-between="12"
              :breakpoints="{
                768: { slidesPerView: 2.1, spaceBetween: 16 },
                1024: { slidesPerView: 3, spaceBetween: 16 }
              }"
            >
              <SwiperSlide v-for="t in testimonials" :key="t.quote">
                <UCard class="h-full">
                  <template #header>
                    <div class="flex items-center justify-between">
                      <div class="text-xs font-semibold text-emerald-500">Feedback</div>
                      <div class="flex gap-1 opacity-70 text-amber-400 text-xs">★★★★★</div>
                    </div>
                  </template>
                  <p class="text-sm text-slate-600 dark:text-slate-300">{{ t.quote }}</p>
                  <div class="mt-4 text-sm font-medium">{{ t.name }}</div>
                  <div class="text-xs text-slate-600 dark:text-slate-300">{{ t.company }}</div>
                </UCard>
              </SwiperSlide>
            </Swiper>
          </ClientOnly>
        </div>
      </UContainer>
    </section>

    <section id="about" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="grid gap-10 md:grid-cols-2 md:items-start">
          <div class="space-y-4">
            <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Who you&apos;ll work with</h2>
            <p class="text-slate-600 dark:text-slate-300">
              I&apos;m Charles, a Security &amp; DevOps engineer with hands‑on experience in ethical hacking,
              SecOps, and full‑stack development. I help teams ship secure infrastructure, automate noisy
              tasks, and turn raw data into clear insights.
            </p>
            <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li class="flex gap-2">
                <span class="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-semibold">1</span>
                <span>
                  Designed and secured infrastructure with HashiCorp Vault, Prometheus, Grafana, Wazuh,
                  ELK/Graylog, Terraform, and Ansible.
                </span>
              </li>
              <li class="flex gap-2">
                <span class="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-semibold">2</span>
                <span>
                  Practical experience in vulnerability analysis, SOC tooling, and home‑lab environments for malware
                  analysis and incident response.
                </span>
              </li>
              <li class="flex gap-2">
                <span class="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-semibold">3</span>
                <span>
                  Comfortable across Laravel, Vue 3, Nuxt, and automation platforms, so security and delivery move together.
                </span>
              </li>
            </ul>
          </div>

          <div class="space-y-4">
            <div class="surface rounded-2xl p-4">
              <div class="text-sm font-medium">Quick links</div>
              <div class="mt-3 flex flex-wrap gap-2">
                <UButton color="primary" variant="soft" size="sm" to="https://www.linkedin.com/in/charles-kaberere-1a686b227/" target="_blank">
                  LinkedIn profile
                </UButton>
                <UButton color="neutral" variant="soft" size="sm" to="https://github.com/dchalloh4" target="_blank">
                  GitHub
                </UButton>
                <UButton color="neutral" variant="soft" size="sm" to="https://bio.site/charlesKaberere" target="_blank">
                  Bio &amp; links
                </UButton>
                <UButton color="neutral" variant="soft" size="sm" to="https://flowcv.com/resume/cjo93sm5ra76" target="_blank">
                  View CV
                </UButton>
              </div>
            </div>

            <div class="surface rounded-2xl p-4">
              <div class="text-sm font-medium">At a glance</div>
              <div class="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <div class="text-xs text-slate-600 dark:text-slate-300">Experience</div>
                  <div class="text-base font-semibold">3+ years</div>
                  <div class="text-xs text-slate-600 dark:text-slate-300">Security &amp; DevOps</div>
                </div>
                <div>
                  <div class="text-xs text-slate-600 dark:text-slate-300">Based in</div>
                  <div class="text-base font-semibold">Nairobi</div>
                  <div class="text-xs text-slate-600 dark:text-slate-300">Remote‑friendly</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section id="faq" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="mb-8 space-y-2">
          <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">FAQ</h2>
          <p class="text-slate-600 dark:text-slate-300">Quick answers before you reach out.</p>
        </div>
        <UAccordion :items="faqs" />
      </UContainer>
    </section>

    <section id="contact" class="border-t border-slate-200/60 dark:border-slate-800/60">
      <UContainer class="py-14">
        <div class="grid gap-10 md:grid-cols-2 md:items-start">
          <div class="space-y-3">
            <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Let's automate your next bottleneck</h2>
            <p class="text-slate-600 dark:text-slate-300">
              Share your workflow and the tools you already use. We'll recommend a small pilot that fits your budget.
            </p>
            <div class="space-y-2 text-sm">
              <div class="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span class="text-xs font-semibold text-emerald-500">Email</span>
                <a class="hover:underline" href="mailto:cloudkaberere@gmail.com">cloudkaberere@gmail.com</a>
              </div>
              <div class="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span class="text-xs font-semibold text-emerald-500">Phone</span>
                <a class="hover:underline" href="tel:+254768404054">+254 768 404 054 (Call / WhatsApp)</a>
              </div>
            </div>
          </div>

          <UCard class="surface">
            <template #header>
              <div class="flex items-center justify-between">
                <div class="font-medium">Request a call</div>
                <UBadge color="primary" variant="soft">Free audit</UBadge>
              </div>
            </template>
            <div class="grid gap-3">
              <UInput placeholder="Your name" icon="i-lucide-user" />
              <UInput placeholder="Email" icon="i-lucide-mail" type="email" />
              <UInput placeholder="Company / industry" icon="i-lucide-building-2" />
              <UTextarea placeholder="What do you want to automate? (support, leads, reporting…)" :rows="4" />
              <UButton
                color="primary"
                size="lg"
                :to="'mailto:cloudkaberere@gmail.com?subject=' + encodeURIComponent('MePatner — security & automation enquiry')"
              >
                Send via email
              </UButton>
              <div class="text-xs text-slate-600 dark:text-slate-300">
                This form sends via email (no backend yet), to keep costs low on the free plan.
              </div>
            </div>
          </UCard>
        </div>
      </UContainer>
    </section>
  </div>
</template>