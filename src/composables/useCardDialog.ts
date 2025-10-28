import {Task} from "@/types/card";
import {reactive} from "vue";

export function useCardDialog() {
    const state = reactive({
        visible: false,
        dialogTitle: '',
        title: '',
        description: '',
        editingTaskId: null as number | null
    })

    function open(task?: Task) {
        state.editingTaskId = task?.id ?? null
        state.title = task?.title ?? ''
        state.description = task?.description ?? ''
        state.dialogTitle = task ? 'Rediger kort' : 'Opret nyt kort'
        state.visible = true
    }

    function close() {
        state.visible = false
        state.editingTaskId = null
        state.title = ''
        state.description = ''
    }

    return { state, open, close }
}
