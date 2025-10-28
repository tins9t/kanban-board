<template>
  <v-app>
  <div class="kanban-board-wrapper">
    <h1 class="kanban-board-title">Mit Kanban Board</h1>
    <div class="kanban-board">
      <KanbanColumn
          v-for="status in statuses"
          :key="status"
          :title="getLabel(status)"
          :color="getColor(status)"
          @dragover.prevent
          @drop="event => onDrop(event, status)"
      >
        <div class="tasks-wrapper">
          <div
              v-for="task in getTasksByStatus(status).value"
              :key="task.id"
              class="draggable-task"
              draggable="true"
              @dragstart="event => onDragStart(event, task.id)"
          >
            <KanbanCard
                :id="task.id"
                :title="task.title"
                :description="task.description"
                @edit="() => cardDialog.open(task)"
                @delete="() => openConfirmDialog(task.id)"
            />
          </div>

          <div v-if="getTasksByStatus(status).value.length === 0" class="empty-column-text">
            <span v-if="status === TaskStatus.Backlog">
              Ingen kort endnu! Klik på "+ Tilføj kort" for at oprette et nyt eller træk kort hertil.
            </span>
            <span v-else>
              Ingen kort endnu! Træk kort hertil fra en anden kolonne.
            </span>
          </div>
        </div>

        <button
            v-if="status === TaskStatus.Backlog"
            class="add-card-btn"
            @click="cardDialog.open(undefined)"
        >
          + Tilføj kort
        </button>
      </KanbanColumn>

      <ConfirmDialog
          v-model="confirmDialog.state.visible"
          :title="confirmDialog.state.title"
          :text="confirmDialog.state.text"
          @confirm="confirmDialog.state.onConfirm"
          @cancel="confirmDialog.cancel"
      />

      <CardDialog
          v-model="cardDialog.state.visible"
          :dialog-title="cardDialog.state.dialogTitle"
          v-model:title="cardDialog.state.title"
          v-model:description="cardDialog.state.description"
          @save="payload => onCardSave(payload)"
          @cancel="cardDialog.close"
      />
    </div>
  </div>
  </v-app>
</template>

<script setup lang="ts">
import KanbanColumn from '@/components/kanban/KanbanColumn.vue'
import KanbanCard from '@/components/kanban/KanbanCard.vue'
import ConfirmDialog from '@/components/dialogs/ConfirmDialog.vue'
import CardDialog from '@/components/dialogs/CardDialog.vue'

import { useKanban } from '@/composables/useKanban'
import { useStatus } from '@/composables/useStatus'
import { useConfirmDialog } from '@/composables/useConfirmDialog'
import { useCardDialog } from '@/composables/useCardDialog'
import { TaskStatus } from '@/types/status'

const { getColor, getLabel } = useStatus()
const { getTasksByStatus, addTask, deleteTask, moveTask, updateTask } = useKanban()
const confirmDialog = useConfirmDialog()
const cardDialog = useCardDialog()

const statuses = Object.values(TaskStatus).filter(v => typeof v === 'number') as TaskStatus[]

let draggedTaskId: number | null = null

function onDragStart(event: DragEvent, taskId: number) {
  draggedTaskId = taskId
  event.dataTransfer?.setData('text/plain', taskId.toString())
}

function onDrop(event: DragEvent, newStatus: TaskStatus) {
  if (draggedTaskId !== null) {
    moveTask(draggedTaskId, newStatus)
    draggedTaskId = null
  }
}

function openConfirmDialog(taskId: number) {
  confirmDialog.requestConfirm({
    title: 'Slet kort',
    text: 'Er du sikker på, at du vil slette dette kort?',
    onConfirm: () => deleteTask(taskId),
  })
}

function onCardSave(payload: { title: string; description: string }) {
  if (cardDialog.state.editingTaskId !== null) {
    updateTask(cardDialog.state.editingTaskId, payload.title, payload.description)
  } else {
    addTask(payload.title, payload.description)
  }
  cardDialog.close()
}
</script>

<style>

.kanban-board-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.kanban-board-title {
  font-size: 2em;
  font-weight: bold;
  margin: 50px 16px;
  color: var(--color-black);
}


.kanban-board {
  display: flex;
  gap: 16px;
  padding: 16px;
  overflow-x: auto;
  justify-content: center;
}

.tasks-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-grow: 1;
}

.draggable-task {
  cursor: grab;
}

.empty-column-text {
  font-style: italic;
  color: var(--color-grey);
  text-align: center;
  margin: 8px 0;
  font-size: 0.95em;
}

.add-card-btn {
  margin-top: auto;
  background-color: var(--color-light-green);
  color: var(--color-white);
  border: none;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
}

.add-card-btn:hover {
  background-color: var(--color-green);
}
</style>
