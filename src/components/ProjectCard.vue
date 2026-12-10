<script setup>
import { ArrowUpRight } from '@lucide/vue'
import Card from 'primevue/card'
import Tag from 'primevue/tag'

defineProps({
  project: {
    type: Object,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <Card class="project-card" :class="{ 'project-card-compact': compact }">
    <template #content>
      <img
        v-if="project.image"
        class="project-card-image"
        :src="project.image"
        :alt="project.imageAlt"
        loading="lazy"
      />
      <div class="project-content">
        <div class="project-card-top">
          <span class="project-number">{{ project.number }}</span>
          <span class="project-date">{{ project.date }}</span>
        </div>
        <p class="project-category">{{ project.category }}</p>
        <h3>{{ project.title }}</h3>
        <p class="project-description">{{ project.description }}</p>
        <p v-if="!compact && project.outcome" class="project-outcome">{{ project.outcome }}</p>
        <div class="tag-list">
          <Tag v-for="tag in project.tags" :key="tag" :value="tag" class="skill-tag" />
        </div>
        <div class="project-card-footer">
          <span>{{ project.role }}</span>
          <div v-if="project.demo || project.repo || project.resources?.length" class="project-card-links">
            <a v-if="project.demo" class="project-link" :href="project.demo" target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight :size="15" aria-hidden="true" />
            </a>
            <a v-if="project.repo" class="project-link" :href="project.repo" target="_blank" rel="noreferrer">
              View code <ArrowUpRight :size="15" aria-hidden="true" />
            </a>
            <a
              v-for="resource in project.resources"
              :key="resource.href"
              class="project-link"
              :href="resource.href"
              target="_blank"
              rel="noreferrer"
            >
              {{ resource.label }} <ArrowUpRight :size="15" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>

<style scoped>
.project-card {
  overflow: hidden;
  border: 1px solid rgb(52 60 97 / 8%);
  border-radius: 17px;
  background: #fff;
  box-shadow: 0 8px 24px rgb(36 48 78 / 4%);
  transition: transform 200ms ease, box-shadow 200ms ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 34px rgb(36 48 78 / 10%);
}

.project-card:deep(.p-card-body),
.project-card:deep(.p-card-content) {
  height: 100%;
  padding: 0;
}

.project-card-image {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-bottom: 1px solid rgb(52 60 97 / 8%);
  object-fit: cover;
}

.project-content {
  display: flex;
  min-height: 335px;
  height: 100%;
  flex-direction: column;
  align-items: flex-start;
  padding: 23px 22px 20px;
}

.project-card-compact .project-content {
  min-height: 305px;
}

.project-card-top {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.project-number {
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  border-radius: 50%;
  background: #e8ebf3;
  color: var(--blue);
  font-size: 10px;
  font-weight: 700;
}

.project-date {
  color: #7c8597;
  font-size: 10px;
  font-weight: 500;
}

.project-category {
  margin: 0 0 10px;
  color: #737c8e;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.project-content h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.project-description,
.project-outcome {
  margin: 11px 0 0;
  color: #727b8d;
  font-size: 11px;
  line-height: 1.75;
}

.project-outcome {
  color: #566178;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 17px;
}

.skill-tag {
  padding: 5px 8px;
  border-radius: 999px;
  background: #edf0f5;
  color: #5b657a;
  font-family: inherit;
  font-size: 9px;
  font-weight: 500;
}

.project-card-footer {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 19px;
  color: #7a8292;
  font-size: 10px;
}

.project-card-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.project-link {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--blue);
  font-size: 10px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.project-link:hover {
  color: #202b49;
}

@media (max-width: 640px) {
  .project-content,
  .project-card-compact .project-content {
    min-height: 0;
  }
}
</style>
