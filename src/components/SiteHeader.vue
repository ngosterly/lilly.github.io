<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Menu, X } from '@lucide/vue'
import { sitePath } from '../sitePath.js'

const menuOpen = ref(false)

const links = [
  { label: 'Home', href: sitePath('#home') },
  { label: 'Overview', href: sitePath('#work') },
  { label: 'Projects', href: sitePath('projects.html') },
  { label: 'About', href: sitePath('#about') },
  { label: 'Contact', href: sitePath('#contact') },
]

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <nav class="nav-wrap mx-auto flex max-w-6xl items-center justify-between px-6" aria-label="Main navigation">
      <a class="wordmark" :href="sitePath('#home')" aria-label="Lilly Ngo, home" @click="closeMenu">
        <span class="wordmark-mark">ln</span>
        <span>Lilly Ngo</span>
      </a>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-navigation"
        :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="menuOpen = !menuOpen"
      >
        <X v-if="menuOpen" :size="21" aria-hidden="true" />
        <Menu v-else :size="21" aria-hidden="true" />
      </button>

      <div id="primary-navigation" class="nav-links" :class="{ 'nav-links-open': menuOpen }">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">{{ link.label }}</a>
        <a class="resume-link" :href="sitePath('docu/LillyN-PMResume.pdf')" target="_blank" rel="noopener noreferrer">
          Résumé <ArrowUpRight :size="15" aria-hidden="true" />
        </a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid rgb(52 60 97 / 8%);
  background: rgb(246 247 250 / 92%);
  backdrop-filter: blur(16px);
}

.nav-wrap {
  min-height: 78px;
}

.wordmark,
.nav-links,
.resume-link {
  display: flex;
  align-items: center;
}

.wordmark {
  gap: 11px;
  text-decoration: none;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.035em;
}

.wordmark-mark {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 50%;
  background: var(--ink);
  color: white;
  font-family: Georgia, serif;
  font-size: 15px;
  font-style: italic;
  letter-spacing: -0.08em;
}

.nav-links {
  gap: 27px;
  color: #5f5c59;
  font-size: 13px;
  font-weight: 500;
}

.nav-links a {
  text-decoration: none;
  transition: color 180ms ease;
}

.nav-links a:hover {
  color: var(--blue);
}

.resume-link {
  gap: 5px;
  padding: 10px 15px;
  border: 1px solid #d9deea;
  border-radius: 999px;
  color: var(--ink);
}

.resume-link:hover {
  border-color: var(--ink);
}

.menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

@media (max-width: 640px) {
  .nav-wrap {
    min-height: 68px;
  }

  .menu-toggle {
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
  }

  .nav-links {
    position: absolute;
    top: 67px;
    right: 0;
    left: 0;
    display: none;
    align-items: stretch;
    gap: 0;
    padding: 8px 24px 19px;
    border-bottom: 1px solid rgb(52 60 97 / 8%);
    background: var(--paper);
  }

  .nav-links-open {
    display: flex;
    flex-direction: column;
  }

  .nav-links > a {
    padding: 13px 0;
  }

  .nav-links .resume-link {
    align-self: flex-start;
    padding: 9px 14px;
  }
}
</style>
