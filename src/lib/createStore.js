import { useSyncExternalStore } from 'react'

// 화면 안에서만 유지되는 작은 전역 상태 (DB 대신 사용하는 초안용, 새로고침하면 초기화)
export default function createStore(initial) {
  let state = initial
  const listeners = new Set()
  const get = () => state
  const set = (next) => {
    state = typeof next === 'function' ? next(state) : next
    listeners.forEach((listener) => listener())
  }
  const subscribe = (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  const useStore = () => useSyncExternalStore(subscribe, get, get)
  return { get, set, useStore }
}
