import { useCallback } from 'react'
import createStore from '../lib/createStore.js'
import { getUser, ME_ID } from '../data/users.js'

// 디자인 초안용 가짜 로그인 상태. 실제 인증은 하지 않는다.
const sessionStore = createStore({ user: null })

// 게스트가 좋아요·저장·댓글을 누르면 여는 로그인 안내 다이얼로그 상태
const promptStore = createStore({ open: false, message: '' })

export function mockLogin() {
  sessionStore.set({ user: getUser(ME_ID) })
}

export function mockLogout() {
  sessionStore.set({ user: null })
}

export function closeLoginPrompt() {
  promptStore.set((s) => ({ ...s, open: false }))
}

export const useLoginPrompt = promptStore.useStore

export default function useMockSession() {
  const { user } = sessionStore.useStore()

  // 로그인 상태면 action을 실행하고, 게스트면 로그인 안내를 연다
  const requireLogin = useCallback(
    (action, message = '로그인하고 함께 이야기해요.') => {
      if (sessionStore.get().user) {
        action?.()
        return true
      }
      promptStore.set({ open: true, message })
      return false
    },
    [],
  )

  return { user, isLoggedIn: Boolean(user), login: mockLogin, logout: mockLogout, requireLogin }
}
