import { TaskStatus } from '@/types/status'

export function useStatus() {
    function getColor(status: TaskStatus) {
        switch (status) {
            case TaskStatus.Backlog: return 'var(--color-orange)'
            case TaskStatus.InProgress: return 'var(--color-blue)'
            case TaskStatus.Testing: return 'var(--color-red)'
            case TaskStatus.Done: return 'var(--color-green)'
            default: return 'var(--color-black)'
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

    return { getColor, getLabel }
}
