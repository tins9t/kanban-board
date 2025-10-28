import { computed, ref } from 'vue'
import { Task } from '@/types/card'
import { TaskStatus } from '@/types/status'

export function useKanban() {
    const tasks = ref<Task[]>([
        { id: 1, title: 'Host projekt', description: 'Upload projektet til GitHub Pages eller Vercel', status: TaskStatus.Backlog },
        { id: 2, title: 'Implementér drag & drop', description: 'Gør kort flytbare mellem kolonner', status: TaskStatus.InProgress },
        { id: 3, title: 'Implementér CRUD', description: 'Tilføj Create, Read, Update og Delete af kort', status: TaskStatus.InProgress },
        { id: 4, title: 'Skriv test', description: 'Tilføj unit tests', status: TaskStatus.Testing },
        { id: 5, title: 'Opsæt projekt', description: 'Initialiser Vue-projekt med TypeScript', status: TaskStatus.Done }
    ])

    const getTasksByStatus = (status: TaskStatus) =>
        computed(() => tasks.value.filter(t => t.status === status))

    function addTask(title: string, description: string, status: TaskStatus = TaskStatus.Backlog) {
        const id = tasks.value.length ? Math.max(...tasks.value.map(t => t.id)) + 1 : 1
        tasks.value.push({ id, title, description, status })
    }

    function deleteTask(id: number) {
        tasks.value = tasks.value.filter(t => t.id !== id)
    }

    function moveTask(id: number, newStatus: TaskStatus) {
        const task = tasks.value.find(t => t.id === id)
        if (!task) return
        task.status = newStatus
    }

    function updateTask(id: number, title: string, description: string) {
        const task = tasks.value.find(t => t.id === id)
        if (task) {
            task.title = title
            task.description = description
        }
    }

    return {
        tasks,
        getTasksByStatus,
        addTask,
        deleteTask,
        moveTask,
        updateTask,
    }
}
