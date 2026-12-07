import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import CategoryBadge from './CategoryBadge.jsx'
import StatusBadge from './StatusBadge.jsx'
import ProfilePopover from './ProfilePopover.jsx'
import BookmarkButton from './BookmarkButton.jsx'
import { getUser } from '../data/users.js'
import { formatSchedule, relativeTime } from '../lib/format.js'
import { usePostLike } from '../hooks/useReactions.js'

function Count({ icon, value, label, active }) {
  return (
    <Box
      component="span"
      aria-label={`${label} ${value}`}
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.4, color: active ? 'heart.main' : 'text.secondary', fontSize: '0.8125rem' }}
    >
      {icon}
      {value}
    </Box>
  )
}

// 목록 행: 카테고리 · 제목 · 한 줄 요약 · 작성자(프로필 팝오버) · 지역 · 시간 · 반응 수 · 저장
// 제목 링크를 행 전체로 늘리고, 작성자·저장 버튼만 위로 올려 따로 누를 수 있게 한다
export default function PostRow({ post, showBookmark = true }) {
  const author = getUser(post.authorId)
  const { liked, count } = usePostLike(post.id)
  const iconSx = { fontSize: 16 }
  const schedule = post.recruit?.date ?? post.event?.start
  // 첨부 사진이 있는 글만 썸네일을 보여 주고, 사진은 글마다 다른 대표 사진을 쓴다
  const thumb = post.images?.length ? post.cover : null

  return (
    <Box
      component="article"
      sx={(theme) => ({
        position: 'relative',
        px: { xs: 2, sm: 3 },
        py: 2.25,
        transition: theme.motion.hover,
        '&:hover': { bgcolor: 'background.soft' },
        '&:hover .post-title': { color: 'primary.main' },
        '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' },
      })}
    >
      <Box sx={{ display: 'flex', gap: 2 }}>
      <Box sx={{ flex: 1, minWidth: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap', mb: 1 }}>
        <CategoryBadge category={post.category} />
        {post.recruit && <StatusBadge status={post.recruit.status} />}
        {post.event && <StatusBadge status={post.event.status} label={post.event.status === 'open' ? '접수 중' : undefined} />}
        {schedule && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.4, fontWeight: 600 }}>
            <EventRoundedIcon sx={{ fontSize: 14 }} />
            {formatSchedule(schedule)}
          </Typography>
        )}
        {post.review && <Rating value={post.review.rating} readOnly size="small" aria-label={`평점 ${post.review.rating}점`} />}
      </Box>

      <Typography variant="h4" component="h3" className="post-title" sx={{ transition: 'color 200ms' }}>
        <Box
          component={RouterLink}
          to={`/posts/${post.id}`}
          sx={(theme) => ({
            color: 'inherit',
            textDecoration: 'none',
            '&::after': { content: '""', position: 'absolute', inset: 0 },
            '&:focus-visible': { outline: 'none' },
            '&:focus-visible::after': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: -2, borderRadius: 2 },
          })}
        >
          {post.title}
        </Box>
      </Typography>
      <Typography variant="body2" color="text.secondary" noWrap sx={{ mt: 0.5 }}>
        {post.content.replace(/\n+/g, ' ')}
      </Typography>
      </Box>
      {/* 첨부 사진이 있으면 오른쪽에 썸네일, 여러 장이면 장수 표시 */}
      {thumb && (
        <Box sx={{ position: 'relative', flexShrink: 0, width: { xs: 72, sm: 96 }, height: { xs: 72, sm: 96 }, borderRadius: '12px', overflow: 'hidden', bgcolor: 'grey.100' }}>
          <Box component="img" src={thumb.src} alt={thumb.alt} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          {post.images.length > 1 && (
            <Box
              component="span"
              aria-label={`사진 ${post.images.length}장`}
              sx={{ position: 'absolute', right: 6, bottom: 6, px: 0.75, borderRadius: '6px', bgcolor: 'rgba(7,30,61,0.75)', color: '#FFFFFF', fontSize: '0.6875rem', fontWeight: 700 }}
            >
              +{post.images.length - 1}
            </Box>
          )}
        </Box>
      )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, color: 'text.secondary' }}>
          <ProfilePopover user={author} avatarSize={22} nameVariant="caption" />
          <Typography variant="caption" color="text.secondary" noWrap>
            {post.region} · {relativeTime(post.createdAt)}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Count
            label="좋아요"
            value={count}
            active={liked}
            icon={liked ? <FavoriteRoundedIcon sx={iconSx} /> : <FavoriteBorderRoundedIcon sx={iconSx} />}
          />
          <Count label="조회" value={post.views} icon={<VisibilityOutlinedIcon sx={iconSx} />} />
          <Count label="댓글" value={post.commentCount} icon={<ChatBubbleOutlineRoundedIcon sx={iconSx} />} />
          {showBookmark && <BookmarkButton postId={post.id} />}
        </Box>
      </Box>
    </Box>
  )
}
