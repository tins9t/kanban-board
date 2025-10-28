import type { TaskStatus } from './status'

export interface Task {
    id: number
    title: string
    description: string
    status: TaskStatus
}
