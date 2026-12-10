<script setup>
import { ArrowLeft } from '@lucide/vue'
import ProjectCard from '../components/ProjectCard.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteHeader from '../components/SiteHeader.vue'
import { projects } from '../data/projects.js'
import { sitePath } from '../sitePath.js'

const engineeringProjects = projects.filter((project) => project.section === 'engineering')
const mbaProjects = projects.filter((project) => project.section === 'mba')
</script>

<template>
  <div class="page-shell">
    <SiteHeader />

    <main>
      <!-- intro section -->
      <section class="projects-page-intro section-pad">
        <div class="projects-page-heading mx-auto max-w-6xl px-6">
          <a class="back-link" :href="sitePath('#work')"><ArrowLeft :size="15" aria-hidden="true" /> Back to overview</a>
          <p class="eyebrow">SOFTWARE ENGINEERING · MBA COURSEWORK</p>
          <h1>Projects &amp; <span>Coursework.</span></h1>
          <div class="projects-page-summary">
            <p>
              Explore software engineering and technical research alongside MBA coursework, with project overviews,
              outcomes, posters, and supporting documents.
            </p>
            <div class="project-count"><strong>{{ projects.length }}</strong><span>projects<br />+ coursework</span></div>
          </div>
          <nav class="project-section-links" aria-label="Jump to a project section">
            <a href="#engineering">Software Engineering</a>
            <a href="#mba-coursework">MBA Coursework</a>
          </nav>
        </div>
      </section>

      <!-- project sections -->
       <!-- swe + related schoolwork -->
      <section id="engineering" class="projects-list-section section-pad">
        <div class="projects-list mx-auto max-w-6xl px-6">
          <div class="section-heading">
            <div>
              <p class="eyebrow">SOFTWARE ENGINEERING · TECHNICAL RESEARCH</p>
              <h2>Engineering <span>work</span></h2>
            </div>
            <p class="section-intro">
              Software, systems, and research projects grounded in technical problem-solving and collaboration.
            </p>
          </div>
          <div class="project-grid">
            <ProjectCard v-for="project in engineeringProjects" :key="project.id" :project="project" />
          </div>
        </div>
      </section>
      
        <!-- mba -->
      <section id="mba-coursework" class="mba-coursework-section section-pad">
        <div class="projects-list mx-auto max-w-6xl px-6">
          <div class="section-heading">
            <div>
              <p class="eyebrow">UNIVERSITY OF MARYLAND GLOBAL CAMPUS · MBA</p>
              <h2>MBA <span>coursework</span></h2>
            </div>
            <p class="section-intro">
              Coursework applying business strategy, market analysis, and planning to real product-launch scenarios.
            </p>
          </div>
          <div class="project-grid">
            <ProjectCard v-for="project in mbaProjects" :key="project.id" :project="project" />
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.projects-page-intro {
  background: var(--paper);
}

.projects-page-heading {
  padding-top: 10px;
}

.back-link {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: 7px;
  margin-bottom: 42px;
  color: #6e7789;
  font-size: 11px;
  text-decoration: none;
  transition: color 180ms ease;
}

.back-link:hover {
  color: #202b49;
}

.projects-page-heading .eyebrow {
  margin-bottom: 16px;
}

.projects-page-heading h1 {
  margin: 0;
  font-size: clamp(46px, 6vw, 74px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.projects-page-heading h1 span {
  color: var(--blue);
}

.projects-page-summary {
  display: flex;
  max-width: 800px;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  margin-top: 25px;
}

.projects-page-summary > p {
  max-width: 520px;
  margin: 0;
  color: #70798b;
  font-size: 14px;
  line-height: 1.8;
}

.project-count {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #727b8d;
  font-size: 10px;
  line-height: 1.4;
}

.project-count strong {
  color: var(--blue);
  font-size: 35px;
  font-weight: 500;
  letter-spacing: -0.07em;
}

.project-section-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.project-section-links a {
  padding: 8px 13px;
  border: 1px solid rgb(52 60 97 / 15%);
  border-radius: 999px;
  color: #59657b;
  font-size: 11px;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease;
}

.project-section-links a:hover {
  background: #e8ebf3;
  color: var(--blue);
}

.projects-list-section {
  min-height: 50vh;
  background: #eef0f5;
}

.mba-coursework-section {
  background: var(--paper);
}

@media (max-width: 640px) {
  .projects-page-summary {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
  }

  .projects-page-summary > p {
    font-size: 12px;
  }

  .back-link {
    margin-bottom: 32px;
  }
}
</style>
