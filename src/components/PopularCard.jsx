import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import ChatBubbleRoundedIcon from '@mui/icons-material/ChatBubbleRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import NewBadge from './NewBadge.jsx'
import { getCategory } from '../data/categories.js'
import { getUser } from '../data/users.js'
import { isNew } from '../lib/format.js'
import { usePostLike } from '../hooks/useReactions.js'

// 홈 인기 글 카드
// 위: 사진 (레퍼런스3의 둥근 이미지 카드) / 아래: 연한 라임 띠에 카테고리·제목·반응 수 (레퍼런스1의 색 띠)
export default function PopularCard({ post, rank }) {
  const cover = post.cover
  const author = getUser(post.authorId)
  const { count } = usePostLike(post.id)

  return (
    <Box
      component={RouterLink}
      to={`/posts/${post.id}`}
      aria-label={`인기 ${rank}위: ${post.title}`}
      sx={(theme) => ({
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: '16px',
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        bgcolor: 'lime.soft',
        border: '1px solid',
        borderColor: 'rgba(181,230,29,0.45)',
        boxShadow: 1,
        transition: theme.motion.hover,
        '& .cover': { transition: 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)' },
        '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 },
        '&:hover .cover': { transform: 'scale(1.06)' },
        '&:hover .go': { bgcolor: 'navy', color: '#FFFFFF' },
        '&:focus-visible': { outline: `3px solid ${theme.palette.primary.main}`, outlineOffset: 3 },
      })}
    >
      <Box sx={{ position: 'relative', height: { xs: 130, sm: 140 }, overflow: 'hidden', bgcolor: 'grey.100' }}>
        <Box className="cover" component="img" src={cover.src} alt="" loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <Box
          aria-hidden
          sx={{ position: 'absolute', top: 10, left: 10, minWidth: 26, height: 26, px: 1, borderRadius: 999, bgcolor: 'rgba(7,30,61,0.82)', color: '#FFFFFF', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: '0.75rem', backdropFilter: 'blur(4px)' }}
        >
          {rank}
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 1.75, color: 'lime.text' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
          <Typography variant="caption" sx={{ fontWeight: 800 }}>
            {getCategory(post.category)?.label}
          </Typography>
          {isNew(post.createdAt) && <NewBadge />}
        </Box>
        <Typography
          component="h3"
          sx={{ fontSize: '0.9375rem', fontWeight: 800, lineHeight: 1.4, color: 'navy', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '2.8em' }}
        >
          {post.title}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mt: 'auto', pt: 1.25 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
            {author?.nickname ?? '탈퇴한 회원'}
          </Typography>
          <Box component="span" aria-label={`좋아요 ${count}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.3, fontSize: '0.75rem', fontWeight: 700 }}>
            <FavoriteRoundedIcon sx={{ fontSize: 14 }} />
            {count}
          </Box>
          <Box component="span" aria-label={`댓글 ${post.commentCount}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.3, fontSize: '0.75rem', fontWeight: 700 }}>
            <ChatBubbleRoundedIcon sx={{ fontSize: 13 }} />
            {post.commentCount}
          </Box>
          <Box
            className="go"
            aria-hidden
            sx={(theme) => ({ ml: 'auto', flexShrink: 0, width: 28, height: 28, borderRadius: '50%', bgcolor: '#FFFFFF', color: 'navy', display: 'grid', placeItems: 'center', transition: theme.motion.hover })}
          >
            <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
