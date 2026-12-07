import createStore from '../lib/createStore.js'
import useMockSession from './useMockSession.js'
import { POSTS } from '../data/posts.js'
import { COMMENTS } from '../data/comments.js'

// 좋아요·저장 상태 (화면 안에서만 유지, 새로고침하면 초기화)
// 게스트 보기에서는 누른 표시 없이 보이고, 회원 보기에서만 미리보기 사용자의 상태를 보여 준다
// 초기값: 미리보기 사용자(드롭샷)가 이미 좋아요·저장한 글
const reactionStore = createStore({
  likedPosts: new Set(['p2', 'p9', 'p21']),
  likedComments: new Set(['c7']),
  bookmarks: [
    { postId: 'p8', savedAt: '2026-12-06T10:00:00+09:00' },
    { postId: 'p2', savedAt: '2026-12-06T22:30:00+09:00' },
    { postId: 'p3', savedAt: '2026-12-05T12:00:00+09:00' },
    { postId: 'p-deleted', savedAt: '2026-11-30T12:00:00+09:00' },
  ],
})

const toggleInSet = (set, id) => {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

const baseLikes = (id, list) => list.find((item) => item.id === id)?.likes ?? 0
const initial = reactionStore.get()

export function usePostLike(postId) {
  const { likedPosts } = reactionStore.useStore()
  const { isLoggedIn } = useMockSession()
  const liked = isLoggedIn && likedPosts.has(postId)
  // 목업 좋아요 수는 초기 상태 기준이므로 토글 차이만 더한다
  const count = baseLikes(postId, POSTS) + (liked ? 1 : 0) - (initial.likedPosts.has(postId) ? 1 : 0)
  const toggle = () => reactionStore.set((s) => ({ ...s, likedPosts: toggleInSet(s.likedPosts, postId) }))
  return { liked, count, toggle }
}

export function useCommentLike(commentId) {
  const { likedComments } = reactionStore.useStore()
  const { isLoggedIn } = useMockSession()
  const liked = isLoggedIn && likedComments.has(commentId)
  const count = baseLikes(commentId, COMMENTS) + (liked ? 1 : 0) - (initial.likedComments.has(commentId) ? 1 : 0)
  const toggle = () => reactionStore.set((s) => ({ ...s, likedComments: toggleInSet(s.likedComments, commentId) }))
  return { liked, count, toggle }
}

export function useBookmark(postId) {
  const { bookmarks } = reactionStore.useStore()
  const { isLoggedIn } = useMockSession()
  const saved = isLoggedIn && bookmarks.some((b) => b.postId === postId)
  const toggle = () => {
    reactionStore.set((s) => ({
      ...s,
      bookmarks: saved
        ? s.bookmarks.filter((b) => b.postId !== postId)
        : [{ postId, savedAt: new Date().toISOString() }, ...s.bookmarks],
    }))
    return !saved
  }
  return { saved, toggle }
}

export function useSavedList() {
  const { bookmarks } = reactionStore.useStore()
  return [...bookmarks].sort((a, b) => b.savedAt.localeCompare(a.savedAt))
}

export function useLikedPostIds() {
  return reactionStore.useStore().likedPosts
}
