<template>
  <div class="kanban-column" :style="{ '--column-color': color }">
    <div class="column-header">{{ title }}</div>
    <div class="column-body">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps<{
  title: string
  color?: string
}>()

const color = props.color || 'var(--color-black)'
</script>

<style>
.kanban-column {
  width: 300px;
  background-color: var(--color-white);
  border: 4px solid var(--column-color);
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  height: 100%;
  margin-right: 16px;
  overflow: hidden;
}

.column-header {
  padding: 12px;
  font-weight: bold;
  font-size: 1.1em;
  color: var(--color-white);
  background-color: var(--column-color);
}

.column-body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
