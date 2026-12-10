<script setup>
import { Code, Mail } from '@lucide/vue'
import { sitePath } from '../sitePath.js'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-inner mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 sm:flex-row">
      <a class="footer-brand" :href="sitePath('#home')"
        >Lilly Ngo <span>© {{ new Date().getFullYear() }}</span></a
      >
      <p>Made with Love!</p>
      <div class="social-links" aria-label="Social links">
        <a href="mailto:wlillyngo@gmail.com" aria-label="Email Lilly"><Mail :size="18" /></a>
        <a href="https://www.linkedin.com/in/lillyn-g" target="_blank" rel="noreferrer" aria-label="Lilly on LinkedIn">
          <span class="linkedin-mark" aria-hidden="true">in</span>
        </a>
        <a href="https://github.com/ngosterly" target="_blank" rel="noreferrer" aria-label="Lilly on GitHub">
          <Code :size="18" />
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--ink);
  color: white;
}

.footer-inner {
  min-height: 82px;
}

.footer-brand {
  color: white;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
}

.footer-brand span {
  margin-left: 6px;
  color: #a7aebc;
  font-size: 10px;
  font-weight: 400;
}

.footer-inner > p {
  margin: 0;
  color: #c0c5d0;
  font-family: var(--font-note);
  font-size: 15px;
  font-style: normal;
}

.social-links {
  display: flex;
  align-items: center;
  gap: 18px;
}

.social-links a {
  display: grid;
  color: #d4d8e1;
  text-decoration: none;
  transition: color 180ms ease;
}

.social-links a:hover {
  color: white;
}

.linkedin-mark {
  display: grid;
  width: 18px;
  height: 18px;
  place-items: center;
  border: 1.5px solid currentColor;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}

@media (max-width: 640px) {
  .footer-inner {
    min-height: 0;
    padding-top: 22px;
    padding-bottom: 22px;
  }
}
</style>
