<template>
  <v-app color="background">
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
        <v-sheet class="tasks-wrapper">
          <div
              v-for="task in getTasksByStatus(status)"
              :key="task.id"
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

          <div v-if="getTasksByStatus(status).length === 0" class="empty-column-text">
              {{ getEmptyColumnText(status) }}
        </div>

        </v-sheet>

        <v-btn
            v-if="status === TaskStatus.Backlog"
            color="add"
            @click="cardDialog.open(undefined)"
        >
          + Tilføj kort
        </v-btn>
      </KanbanColumn>

      <ConfirmDialog
          v-model:modelValue="confirmDialog.state.visible"
          :title="confirmDialog.state.title"
          :text="confirmDialog.state.text"
          @confirm="confirmDialog.state.onConfirm"
          @cancel="confirmDialog.cancel"
      />

      <CardDialog
          v-model:modelValue="cardDialog.state.visible"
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

const { getColor, getLabel, statuses } = useStatus()
const { getTasksByStatus, addTask, deleteTask, moveTask, updateTask } = useKanban()
const confirmDialog = useConfirmDialog()
const cardDialog = useCardDialog()

const getEmptyColumnText = (status: TaskStatus) => {
  return status === TaskStatus.Backlog
      ? 'Ingen kort endnu! Klik på "+ Tilføj kort" for at oprette et nyt eller træk kort hertil.'
      : 'Ingen kort endnu! Træk kort hertil fra en anden kolonne.'
}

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
  font-weight: bold;
  margin: 50px 16px;
}

.kanban-board {
  display: flex;
  gap: 16px;
  padding: 16px;
  justify-content: center;
}

.tasks-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-grow: 1;
}

.empty-column-text {
  font-style: italic;
  text-align: center;
  margin: 8px 0;
  font-size: 0.95em;
}
</style>
