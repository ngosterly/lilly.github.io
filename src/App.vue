<script setup>
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from '@lucide/vue'
import HeroBubbles from './components/other/HeroBubbles.vue'
import ProjectCard from './components/ProjectCard.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import MofuSvg from './components/other/MofuSVG.vue'
import CoffeeCup from './components/other/CoffeeSVG.vue'
import { projects } from './data/projects.js'
import { sitePath } from './sitePath.js'

const featuredProjects = projects.filter((project) => project.featured)
</script>

<template>
  <div class="page-shell">
    <SiteHeader />

    <!-- hero section -->
    <main>

      <div class="hero-backdrop">
        <HeroBubbles />
        <section id="home" class="hero-section mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div class="hero-copy">
            <p class="eyebrow"><span class="status-dot"></span> SOFTWARE DEVELOPER · MBA CANDIDATE</p>
            <h1>Building the tools<br />teams actually <span>use.</span></h1>
            <p class="hero-description">
              I’m Lilly, a software developer with experience building internal tools and coordinating cross-functional
              work. I translate stakeholder needs into clear scope, practical plans, and solutions teams can use.
            </p>
            <div class="hero-actions">
              <a class="primary-button" :href="sitePath('projects.html')">
                Explore my projects <ArrowRight :size="17" aria-hidden="true" />
              </a>
              <a class="text-link" href="#about">A little about me <ArrowDown :size="15" aria-hidden="true" /></a>
            </div>
            <div class="hero-note">
              <span class="note-line"></span>
              <p>It's nice to meet you! <3</p>
            </div>
          </div>

          <!-- portrait area -->
          <div class="portrait-wrap">
            <div class="portrait-blob" aria-hidden="true"></div>
            <div class="portrait-frame">
              <img :src="sitePath('images/me.PNG')" alt="Portrait of Lilly Ngo" class="portrait-image" />
              <div class="portrait-caption">
                <span class="portrait-caption-dot"></span>
                <div>
                  <strong>Lilly Ngo</strong>
                  <span>Software Engineer I</span>
                </div>
              </div>
            </div>
            <div class="orbit-note orbit-note-top"><span>↙</span>plans trips around food only</div>
            <div class="orbit-note orbit-note-bottom">chronically listening to music <span>♫</span></div>
          </div>
        </section>
      </div>

      <section id="work" class="work-section section-pad">
        <div class="section-inner mx-auto max-w-6xl px-6">
          <div class="section-heading">
            <div>
              <p class="eyebrow">A QUICK LOOK AT MY WORK</p>
              <h2>Selected <span>projects</span></h2>
            </div>
            <p class="section-intro">
              Technical projects, team delivery, and research - identifying the problems, promoting collaboration, and
              delivering the outcomes behind the work.
            </p>
          </div>

          <div class="project-grid">
            <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" compact />
          </div>
          <a class="all-projects-link" :href="sitePath('projects.html')">
            Browse all {{ projects.length }} projects <ArrowUpRight :size="16" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="about" class="about-section section-pad">
        <div class="about-inner mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div class="about-heading">
            <p class="eyebrow">A LITTLE ABOUT ME</p>
            <h2>People, plans,<br /><span>technical delivery.</span></h2>

            <div class="about-stamps">
              <div class="about-stamp" aria-hidden="true">
                <span>LISTEN<br />PLAN<br />DELIVER</span>
                <span class="stamp-star">✳</span>
              </div>

              <div class="about-stamp about-stamp--cat" role="img" aria-label="Co-worker: My cat Mofu!">
                <MofuSvg class="stamp-icon" />
                <span>CO-WORKER:<br />MY CAT MOFU!</span>
              </div>
            </div>
          </div>
          <div class="about-copy">
            <p class="about-lead">
              I like being there from the first conversation about a problem to the day the solution is actually in use.
            </p>
            <p>
              At K&amp;L Microwave, I work with engineers and other departments to shape internal applications for
              production and sales workflows. I gather requirements, write specifications, perform testing, and
              coordinate priorities across the team.
            </p>
            <p>
              Before that, I supported IT integration at TidalHealth during a hospital merger, working across EPIC
              interfaces, cloud integration, and data exchange, and built EPIC microsites to improve patient access to
              information.
            </p>
            <p>
              I’ve always been the one organizing the group project, checking in on how everyone’s doing, and making
              sure things actually get finished. Over time I got curious about the bigger picture: how organizations
              run, how outside factors shape a project’s outcome, and how the right structure helps a team work well. I
              started my MBA to turn that instinct into real skill, so I can lead teams as well as I support them.
            </p>
            <div class="about-facts">
              <div>
                <span class="fact-label">MBA · EXPECTED 2028</span>
                <strong>University of Maryland<br />Global Campus</strong>
              </div>
              <div>
                <span class="fact-label">B.S. · MAY 2026</span>
                <strong>Computer Science<br />&amp; Mathematics</strong>
              </div>
            </div>
            <div class="experience-note">
              <span class="experience-mark"></span>
              <p><strong>Currently:</strong> Software Engineer at K&amp;L Microwave</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" class="contact-section section-pad">
        <div class="contact-inner mx-auto max-w-6xl px-6">
          <CoffeeCup class="contact-cup" />
          <p class="eyebrow">LET’S CONNECT! ⸜(｡˃ ᵕ ˂ )⸝♡</p>
          <h2>Up for a coffee chat?<br /><span>First round's on me!</span></h2>
          <p class="contact-copy">Virtual coffee works too. I’d love to hear from you!</p>
          <a class="contact-button" href="mailto:wlillyngo@gmail.com">
            <Mail :size="17" aria-hidden="true" /> Say hello <ArrowUpRight :size="16" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.hero-backdrop {
  position: relative;
  overflow: hidden;
}

.hero-section {
  position: relative;
  z-index: 1;
  min-height: 660px;
  padding-top: 66px;
  padding-bottom: 92px;
}

.hero-copy {
  position: relative;
  z-index: 1;
  padding: 15px 0;
}

.hero-copy h1,
.about-heading h2,
.contact-inner h2 {
  margin: 0;
  font-size: clamp(42px, 5.2vw, 64px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.hero-copy h1 span,
.about-heading h2 span,
.contact-inner h2 span {
  color: var(--blue);
}

.hero-description {
  max-width: 460px;
  margin: 25px 0 0;
  color: #687184;
  font-size: 16px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 25px;
  margin-top: 30px;
}

.primary-button,
.contact-button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 19px;
  border: 0;
  border-radius: 999px;
  background: var(--ink);
  color: white;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 180ms ease,
    background 180ms ease;
}

.primary-button:hover,
.contact-button:hover {
  transform: translateY(-2px);
  background: var(--blue);
}

.text-link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #5c667d;
  font-size: 12px;
  text-decoration: none;
}

.text-link:hover {
  color: var(--blue);
}

.hero-note {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 65px;
}

.note-line {
  width: 35px;
  height: 1px;
  background: #b3bbcc;
}

.hero-note p {
  margin: 0;
  color: #7d8596;
  font-family: var(--font-note);
  font-size: 16px;
  font-style: normal;
}

.portrait-wrap {
  position: relative;
  width: min(100%, 455px);
  justify-self: end;
}

.portrait-blob {
  position: absolute;
  top: 6%;
  right: -3%;
  width: 86%;
  height: 84%;
  border-radius: 47% 53% 59% 41% / 39% 43% 57% 61%;
  background: #e2e7f2;
  transform: rotate(7deg);
}

.portrait-frame {
  position: relative;
  z-index: 1;
  width: 84%;
  aspect-ratio: 0.84;
  margin: 20px auto;
  overflow: hidden;
  border: 8px solid white;
  border-radius: 48% 48% 24px 24px;
  background: #e1e4eb;
  box-shadow: 0 22px 65px rgb(36 48 78 / 14%);
}

.portrait-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
}

.portrait-caption {
  position: absolute;
  right: 12px;
  bottom: 12px;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 14px;
  border: 1px solid rgb(255 255 255 / 55%);
  border-radius: 14px;
  background: rgb(255 255 255 / 88%);
  backdrop-filter: blur(8px);
}

.portrait-caption div {
  display: grid;
  gap: 2px;
}

.portrait-caption strong {
  font-size: 12px;
}

.portrait-caption div span {
  color: #70798b;
  font-size: 10px;
}

.portrait-caption-dot,
.status-dot,
.experience-mark {
  width: 7px;
  height: 7px;
  flex: 0 0 auto;
  border-radius: 50%;
  background: #9cb55b;
  box-shadow: 0 0 0 4px rgb(156 181 91 / 15%);
}

.portrait-caption-dot {
  width: 9px;
  height: 9px;
  box-shadow: none;
}

.orbit-note {
  position: absolute;
  z-index: 2;
  padding: 10px 14px;
  border: 1px solid rgb(52 60 97 / 8%);
  border-radius: 999px;
  background: white;
  box-shadow: 0 7px 22px rgb(36 48 78 / 8%);
  color: #58627a;
  font-family: var(--font-note);
  font-size: 16px;
  font-style: normal;
}

.orbit-note span {
  margin-left: 3px;
  color: var(--blue);
  font-family: var(--font-body);
  font-style: normal;
}

.orbit-note-top {
  top: 13%;
  right: -1%;
  transform: rotate(5deg);
}

.orbit-note-bottom {
  bottom: -3%;
  left: 0;
  transform: rotate(-5deg);
}

.work-section {
  background: #eef0f5;
}

.all-projects-link {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: 7px;
  margin: 30px auto 0;
  color: var(--blue);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: color 180ms ease;
}

.all-projects-link:hover {
  color: #202b49;
}

.about-section {
  background: var(--paper);
}

.about-inner {
  align-items: start;
}

.about-heading {
  position: relative;
  min-height: 340px;
}

.about-heading .eyebrow {
  margin-bottom: 15px;
}

.about-heading h2 {
  font-size: clamp(36px, 4vw, 48px);
  letter-spacing: -0.03em;
  line-height: 1.16;
}

.about-heading h2 span {
  font-size: 0.83em;
}

.about-stamps {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 40px;
}

.about-stamp {
  display: flex;
  width: 118px;
  height: 118px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  /* margin-top: 40px; */
  border: 1px solid #d7ddea;
  border-radius: 50%;
  color: var(--blue);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.17em;
  line-height: 1.5;
  text-align: center;
  transform: rotate(-11deg);
}

.about-stamp--cat {
  transform: rotate(9deg) translateY(14px);
}

.about-stamp .stamp-icon {
  width: 40px;
  height: 40px;
}

.stamp-star {
  font-size: 19px;
  line-height: 1;
}

.about-copy {
  max-width: 610px;
  color: #6e7789;
  font-size: 13px;
  line-height: 1.85;
}

.about-copy p {
  margin: 0 0 18px;
}

.about-copy .about-lead {
  margin-bottom: 19px;
  color: var(--ink);
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.5;
}

.about-facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 30px;
  padding-top: 22px;
  border-top: 1px solid #e0e4ec;
}

.about-facts div {
  display: grid;
  gap: 9px;
}

.fact-label {
  color: #7c8698;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.about-facts strong {
  color: #343c4e;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.55;
}

.experience-note {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
}

.experience-note p {
  margin: 0;
  color: #5c667d;
  font-size: 11px;
}

.experience-note strong {
  color: #343c4e;
}

.contact-cup {
  margin-bottom: 14px;
}

.contact-section {
  background: #e8ebf3;
  text-align: center;
}

.contact-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.contact-inner .eyebrow {
  justify-content: center;
}

.contact-inner h2 {
  font-size: clamp(42px, 5vw, 62px);
  letter-spacing: -0.03em;
}

.contact-copy {
  max-width: 430px;
  margin: 20px 0 25px;
  color: #63708a;
  font-size: 13px;
  line-height: 1.7;
}

@media (max-width: 900px) {
  .hero-section {
    min-height: 0;
    gap: 28px;
    padding-top: 75px;
    padding-bottom: 75px;
  }

  .hero-copy h1 {
    font-size: clamp(43px, 7vw, 62px);
  }

  .portrait-wrap {
    width: min(100%, 390px);
  }

  .about-inner {
    gap: 35px;
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding-top: 54px;
    padding-bottom: 62px;
  }

  .hero-copy h1 {
    font-size: clamp(43px, 11vw, 58px);
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-note {
    margin-top: 38px;
  }

  .portrait-wrap {
    width: min(88%, 360px);
    margin: 0 auto;
  }

  .orbit-note-top {
    right: -8%;
  }

  .orbit-note-bottom {
    left: -7%;
  }

  .about-heading {
    min-height: 0;
  }

  .about-stamp {
    position: absolute;
    top: -5px;
    right: 0;
    width: 82px;
    height: 82px;
    margin-top: 0;
    font-size: 6px;
  }

  .stamp-star {
    font-size: 14px;
  }

  .about-copy {
    font-size: 12px;
  }

  .about-copy .about-lead {
    font-size: 17px;
  }

  .about-facts {
    gap: 10px;
  }

  .contact-inner h2 {
    font-size: 44px;
  }

  .contact-copy {
    max-width: 285px;
    font-size: 12px;
  }
}
</style>
