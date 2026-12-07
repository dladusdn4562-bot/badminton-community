import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CategoryBadge from './CategoryBadge.jsx'
import StatusBadge from './StatusBadge.jsx'
import BookmarkButton from './BookmarkButton.jsx'
import { getPost } from '../data/posts.js'
import { getUser } from '../data/users.js'
import { formatDate } from '../lib/format.js'
import { useBookmark } from '../hooks/useReactions.js'

// 저장한 글 행: 카테고리 · 제목 · 작성자 · 저장일 (+ 모집 글은 현재 상태)
// 삭제된 글은 "삭제된 글입니다."로 표시하고 목록에서 지울 수 있다
export default function SavedPostRow({ bookmark }) {
  const post = getPost(bookmark.postId)
  const { toggle } = useBookmark(bookmark.postId)
  const rowSx = { display: 'flex', alignItems: 'center', gap: 2, px: { xs: 2, sm: 3 }, py: 2, '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' } }

  if (!post) {
    return (
      <Box sx={{ ...rowSx, color: 'text.disabled' }}>
        <Typography variant="body2" sx={{ flex: 1 }}>
          삭제된 글입니다.
        </Typography>
        <Button size="small" variant="outlined" onClick={toggle}>
          목록에서 지우기
        </Button>
      </Box>
    )
  }

  return (
    <Box component="article" sx={rowSx}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', gap: 0.75, mb: 0.75 }}>
          <CategoryBadge category={post.category} />
          {post.recruit && <StatusBadge status={post.recruit.status} />}
        </Box>
        <Typography
          variant="subtitle1"
          component={RouterLink}
          to={`/posts/${post.id}`}
          noWrap
          sx={{ display: 'block', color: 'text.primary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
        >
          {post.title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {getUser(post.authorId)?.nickname} · {formatDate(bookmark.savedAt)} 저장
        </Typography>
      </Box>
      <BookmarkButton postId={post.id} />
    </Box>
  )
}
