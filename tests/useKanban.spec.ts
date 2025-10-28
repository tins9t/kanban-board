import { describe, it, expect, beforeEach } from 'vitest'
import { useKanban } from '@/composables/useKanban'
import { TaskStatus } from '@/types/status'

describe('useKanban composable', () => {
    let kanban: ReturnType<typeof useKanban>

    beforeEach(() => {
        kanban = useKanban()
    })

    it('adds a new task correctly', () => {
        // Arrange
        const title = 'Test Task'
        const description = 'Test Description'

        // Act
        kanban.addTask(title, description)

        // Assert
        const tasks = kanban.getTasksByStatus(TaskStatus.Backlog).value
        const addedTask = tasks.find(t => t.title === title)
        expect(addedTask).toBeDefined()
    })

    it('deletes a task correctly', () => {

        // Arrange:
        const title = 'Task to Delete'
        const description = 'Delete me'
        kanban.addTask(title, description)

        const tasksBefore = kanban.getTasksByStatus(TaskStatus.Backlog).value
        const taskToDelete = tasksBefore.find(t => t.title === title)
        expect(taskToDelete).toBeDefined()

        // Act
        if (taskToDelete) kanban.deleteTask(taskToDelete.id)

        // Assert
        const tasksAfter = kanban.getTasksByStatus(TaskStatus.Backlog).value
        const deletedTask = tasksAfter.find(t => t.title === title)
        expect(deletedTask).toBeUndefined()
    })
})