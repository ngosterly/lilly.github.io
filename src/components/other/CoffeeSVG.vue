<template>
  <svg
    class="coffee-cup"
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    stroke-width="3.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- steam -->
    <g class="steam">
      <path class="wisp wisp-1" d="M44 48 C38 41 50 35 44 27 C38 20 48 16 44 10" />
      <path class="wisp wisp-2" d="M57 46 C51 37 63 31 57 21 C51 13 61 9 57 3" />
      <path class="wisp wisp-3" d="M70 48 C64 41 76 35 70 27 C64 20 74 16 70 10" />
    </g>

    <!-- cup -->
    <g class="cup">
      <path class="cup-body" d="M28 58 H86 V70 C86 88 74 98 57 98 C40 98 28 88 28 70 Z" />
      <path d="M86 64 C101 62 102 84 86 85" />
      <path d="M14 104 H100" />
      <path class="coffee-line" d="M34 64 H80" />
    </g>
  </svg>
</template>

<style scoped>
.coffee-cup {
  width: 88px;
  height: 88px;
  color: var(--blue);
  overflow: visible;
}

.cup-body {
  fill: white;
}

.coffee-line {
  opacity: 0.35;
}

/* Steam: each wisp rises, sways and fades */
.wisp {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: bottom center;
  animation: steam 3.6s ease-in-out infinite;
}

.wisp-2 { animation-delay: 1.2s; }
.wisp-3 { animation-delay: 2.4s; }

@keyframes steam {
  0%   { opacity: 0;   transform: translateY(8px) scaleX(0.9); }
  30%  { opacity: 0.7; }
  70%  { opacity: 0.4; transform: translateY(-4px) scaleX(1.1); }
  100% { opacity: 0;   transform: translateY(-12px) scaleX(0.95); }
}

/* Little wiggle on hover */
.cup {
  transform-box: fill-box;
  transform-origin: bottom center;
  transition: transform 300ms ease;
}

.coffee-cup:hover .cup {
  animation: wiggle 600ms ease-in-out;
}

@keyframes wiggle {
  0%, 100% { transform: rotate(0); }
  25%      { transform: rotate(-6deg); }
  50%      { transform: rotate(5deg); }
  75%      { transform: rotate(-3deg); }
}

@media (prefers-reduced-motion: reduce) {
  .wisp {
    animation: none;
    opacity: 0.5;
  }
  .coffee-cup:hover .cup {
    animation: none;
  }
}
</style>