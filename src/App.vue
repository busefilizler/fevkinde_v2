<script setup>
import SiteHeader from '@/components/SiteHeader.vue'
import HeroSlider from '@/components/HeroSlider.vue'
import AboutSection from '@/components/AboutSection.vue'
import DigitalSection from '@/components/DigitalSection.vue'
import EventSection from '@/components/EventSection.vue'
import WhySection from '@/components/WhySection.vue'
import ReferencesSection from '@/components/ReferencesSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="page">
    <SiteHeader />
    <main>
      <HeroSlider />
      <AboutSection />
      <DigitalSection />
      <EventSection />
      <WhySection />
      <ReferencesSection />
    </main>
    <SiteFooter />
  </div>
</template>
