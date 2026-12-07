import createStore from '../lib/createStore.js'

const toastStore = createStore({ open: false, message: '', action: null, key: 0 })

// action: { label, to } 형태의 이동 링크 (선택)
export function showToast(message, action = null) {
  toastStore.set((s) => ({ open: true, message, action, key: s.key + 1 }))
}

export function hideToast() {
  toastStore.set((s) => ({ ...s, open: false }))
}

export default function useToast() {
  return toastStore.useStore()
}
