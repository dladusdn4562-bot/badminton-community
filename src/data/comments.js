// 목업 댓글 (DB 대신 사용). parentId가 있으면 대댓글이다.
export const COMMENTS = [
  { id: 'c1', postId: 'p1', authorId: 'u1', parentId: null, content: '토요일 10시 게스트 2명 더 가능해요!', createdAt: '2026-12-07T09:10:00+09:00', likes: 3 },
  { id: 'c2', postId: 'p1', authorId: 'u2', parentId: 'c1', mention: '드롭샷', content: '저 참여할게요! D조입니다.', createdAt: '2026-12-07T09:14:00+09:00', likes: 1 },
  { id: 'c3', postId: 'p1', authorId: 'u4', parentId: null, content: '초심도 같이 쳐도 될까요?', createdAt: '2026-12-07T09:20:00+09:00', likes: 0, deleted: true },
  { id: 'c4', postId: 'p1', authorId: 'u1', parentId: 'c3', mention: '헤어핀요정', content: '이번에는 C~D조 위주라서요, 다음에 초심 모임 열면 꼭 알려 드릴게요!', createdAt: '2026-12-07T09:25:00+09:00', likes: 2 },
  { id: 'c5', postId: 'p1', authorId: 'u7', parentId: null, content: '주차 가능한가요?', createdAt: '2026-12-07T09:40:00+09:00', likes: 0, edited: true },

  { id: 'c6', postId: 'p2', authorId: 'u4', parentId: null, content: '3번 진짜 공감해요. 계속 꽉 쥐고 쳤네요 😂', createdAt: '2026-12-06T22:00:00+09:00', likes: 8 },
  { id: 'c7', postId: 'p2', authorId: 'u3', parentId: 'c6', mention: '헤어핀요정', content: '처음엔 다들 그래요. 계란 쥐듯이 가볍게 시작해 보세요.', createdAt: '2026-12-06T22:15:00+09:00', likes: 5 },
  { id: 'c8', postId: 'p2', authorId: 'u6', parentId: null, content: '라켓 밸런스도 영향 있을까요?', createdAt: '2026-12-06T23:02:00+09:00', likes: 2 },
  { id: 'c9', postId: 'p2', authorId: 'u2', parentId: null, content: '저장해 두고 다음 레슨 때 해 볼게요.', createdAt: '2026-12-07T06:40:00+09:00', likes: 1 },
]

export const getComments = (postId) => COMMENTS.filter((c) => c.postId === postId)
