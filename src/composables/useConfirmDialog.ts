import { reactive } from 'vue'

export interface ConfirmOptions {
    title: string
    text: string
    onConfirm: () => void
}

export function useConfirmDialog() {
    const state = reactive({
        visible: false,
        title: '',
        text: '',
        onConfirm: () => {}
    })

    function requestConfirm(options: ConfirmOptions) {
        state.title = options.title
        state.text = options.text
        state.onConfirm = () => {
            options.onConfirm()
            state.visible = false
        }
        state.visible = true
    }

    function cancel() {
        state.visible = false
    }

    return { state, requestConfirm, cancel }
}
