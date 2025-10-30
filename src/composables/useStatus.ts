import { TaskStatus } from '@/types/status'

export function useStatus() {
    function getColor(status: TaskStatus) {
        switch (status) {
            case TaskStatus.Backlog: return 'backlog'
            case TaskStatus.InProgress: return 'inProgress'
            case TaskStatus.Testing: return 'testing'
            case TaskStatus.Done: return 'done'
            default: return 'grey'
        }
    }

    function getLabel(status: TaskStatus) {
        switch (status) {
            case TaskStatus.Backlog: return 'Backlog'
            case TaskStatus.InProgress: return 'In Progress'
            case TaskStatus.Testing: return 'Testing'
            case TaskStatus.Done: return 'Done'
            default: return 'Unknown'
        }
    }

    const statuses = Object.values(TaskStatus).filter(v => typeof v === 'number') as TaskStatus[]

    return { getColor, getLabel, statuses }
}