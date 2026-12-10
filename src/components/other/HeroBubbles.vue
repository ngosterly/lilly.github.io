<script setup>
const rand = (min, max) => min + Math.random() * (max - min)
const sign = () => (Math.random() < 0.5 ? -1 : 1)

const bubbles = Array.from({ length: 10 }, () => ({
  size: rand(40, 240),          // px
  top: rand(5, 95),             // % of hero height
  left: rand(0, 100),           // % of hero width
  opacity: rand(6, 18),         // % of site blue
  dx: sign() * rand(40, 120),   // how far it wanders sideways (px)
  dy: sign() * rand(30, 90),    // how far it wanders up/down (px)
  durX: rand(25, 45),           // seconds; different from durY so paths don't repeat
  durY: rand(30, 55),
  delay: -rand(0, 40),          // negative = already mid-motion on load
}))
</script>

<template>
  <div class="hero-bubbles" aria-hidden="true">
    <span
      v-for="(b, i) in bubbles"
      :key="i"
      class="bubble"
      :style="{
        '--size': b.size + 'px',
        '--top': b.top + '%',
        '--left': b.left + '%',
        '--o': b.opacity + '%',
        '--dx': b.dx + 'px',
        '--dy': b.dy + 'px',
        '--dur-x': b.durX + 's',
        '--dur-y': b.durY + 's',
        '--delay': b.delay + 's',
      }"
    >
      <span class="bubble-inner"></span>
    </span>
  </div>
</template>

<style scoped>
.hero-bubbles {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

/* wanders left/right */
.bubble {
  position: absolute;
  top: var(--top);
  left: var(--left);
  width: var(--size);
  height: var(--size);
  margin: calc(var(--size) / -2) 0 0 calc(var(--size) / -2); /* center on its point */
  animation: drift-x var(--dur-x) ease-in-out var(--delay) infinite;
}

/* wanders up/down and is the visible circle */
.bubble-inner {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: color-mix(in srgb, var(--blue) var(--o), transparent);
  animation: drift-y var(--dur-y) ease-in-out var(--delay) infinite;
}

@keyframes drift-x {
  0%, 100% { transform: translateX(0); }
  25%      { transform: translateX(calc(var(--dx) * 0.7)); }
  50%      { transform: translateX(calc(var(--dx) * -0.4)); }
  75%      { transform: translateX(var(--dx)); }
}

@keyframes drift-y {
  0%, 100% { transform: translateY(0) scale(1); }
  30%      { transform: translateY(var(--dy)) scale(1.05); }
  60%      { transform: translateY(calc(var(--dy) * -0.6)) scale(0.96); }
  80%      { transform: translateY(calc(var(--dy) * 0.3)) scale(1.02); }
}

@media (prefers-reduced-motion: reduce) {
  .bubble,
  .bubble-inner {
    animation: none;
  }
}
</style>