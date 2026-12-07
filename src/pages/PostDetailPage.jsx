import { useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import ButtonBase from '@mui/material/ButtonBase'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded'
import ShareRoundedIcon from '@mui/icons-material/ShareRounded'
import OutlinedFlagRoundedIcon from '@mui/icons-material/OutlinedFlagRounded'
import PageContainer from '../components/PageContainer.jsx'
import ProfilePopover from '../components/ProfilePopover.jsx'
import GradeBadge from '../components/GradeBadge.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import LikeButton from '../components/LikeButton.jsx'
import BookmarkButton from '../components/BookmarkButton.jsx'
import CommentList from '../components/CommentList.jsx'
import PostGallery from '../components/PostGallery.jsx'
import ReportDialog from '../components/ReportDialog.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { getPost } from '../data/posts.js'
import { getUser } from '../data/users.js'
import { getCategory } from '../data/categories.js'
import { formatDate, formatSchedule, relativeTime } from '../lib/format.js'
import { usePostLike } from '../hooks/useReactions.js'
import useMockSession from '../hooks/useMockSession.js'
import { showToast } from '../hooks/useToast.js'

// 모집·대회·리뷰 글의 추가 정보 상자
function InfoBox({ rows, badge }) {
  return (
    <Box sx={{ mt: 3, p: 2.5, borderRadius: '16px', bgcolor: 'background.soft', border: 1, borderColor: 'blue.100' }}>
      {badge && <Box sx={{ mb: 1.5 }}>{badge}</Box>}
      <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 3, rowGap: 1 }}>
        {rows.map(([label, value]) => (
          <Box key={label} sx={{ display: 'contents' }}>
            <Typography component="dt" variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
              {label}
            </Typography>
            <Typography component="dd" variant="body2" sx={{ m: 0, fontWeight: 700 }}>
              {value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

function ActionBarButton({ icon, label, onClick }) {
  return (
    <ButtonBase
      onClick={onClick}
      sx={(theme) => ({
        gap: 0.75,
        px: 2,
        height: 42,
        borderRadius: 999,
        border: 1,
        borderColor: 'divider',
        color: 'text.secondary',
        fontWeight: 700,
        fontSize: '0.9375rem',
        transition: theme.motion.hover,
        '&:hover': { color: 'text.primary', borderColor: 'grey.300' },
        '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
      })}
    >
      {icon}
      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
        {label}
      </Box>
    </ButtonBase>
  )
}

export default function PostDetailPage() {
  const { id } = useParams()
  const post = getPost(id)
  if (!post) return <NotFoundPage message="삭제되었거나 찾을 수 없는 글입니다." />
  return <PostDetail key={post.id} post={post} />
}

function PostDetail({ post }) {
  const navigate = useNavigate()
  const { user, requireLogin } = useMockSession()
  const author = getUser(post.authorId)
  const { liked, count, toggle } = usePostLike(post.id)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [reportOpen, setReportOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [recruitStatus, setRecruitStatus] = useState(post.recruit?.status)
  const mine = user?.id === post.authorId
  const category = getCategory(post.category)

  const share = () => {
    navigator.clipboard?.writeText(window.location.href)
    showToast('링크를 복사했어요.')
  }

  const toggleStatus = () => {
    setMenuAnchor(null)
    const next = recruitStatus === 'open' ? 'closed' : 'open'
    setRecruitStatus(next)
    showToast(next === 'closed' ? '모집을 마감했어요. (디자인 초안)' : '다시 모집 중으로 바꿨어요. (디자인 초안)')
  }

  return (
    <PageContainer narrow sx={{ pb: { xs: 12, md: 5 } }}>
      <Breadcrumbs aria-label="위치" sx={{ mb: 2, fontSize: '0.875rem' }}>
        <Link component={RouterLink} to="/board" underline="hover" color="text.secondary">
          게시판
        </Link>
        <Link component={RouterLink} to={`/board?category=${post.category}`} underline="hover" color="primary" sx={{ fontWeight: 700 }}>
          {category?.label}
        </Link>
      </Breadcrumbs>

      <Box component="article">
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
          <Typography variant="h2" component="h1" sx={{ flex: 1 }}>
            {recruitStatus && (
              <Box component="span" sx={{ mr: 1, verticalAlign: 'middle', display: 'inline-flex' }}>
                <StatusBadge status={recruitStatus} />
              </Box>
            )}
            {post.title}
          </Typography>
          {mine && (
            <>
              <IconButton aria-label="글 메뉴" onClick={(e) => setMenuAnchor(e.currentTarget)}>
                <MoreHorizRoundedIcon />
              </IconButton>
              <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
                <MenuItem onClick={() => navigate(`/posts/${post.id}/edit`)}>수정</MenuItem>
                {recruitStatus && <MenuItem onClick={toggleStatus}>{recruitStatus === 'open' ? '모집 마감으로 바꾸기' : '모집 중으로 바꾸기'}</MenuItem>}
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null)
                    setDeleteOpen(true)
                  }}
                  sx={{ color: 'error.main' }}
                >
                  삭제
                </MenuItem>
              </Menu>
            </>
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mt: 2.5, pb: 2.5, borderBottom: 1, borderColor: 'divider' }}>
          <ProfilePopover user={author} avatarSize={40} nameVariant="body1" />
          {author && <GradeBadge grade={author.grade} />}
          <Typography variant="body2" color="text.secondary">
            {post.region} · {relativeTime(post.createdAt)} · 조회 {post.views}
          </Typography>
        </Box>

        {post.recruit && (
          <InfoBox
            badge={<StatusBadge status={recruitStatus} />}
            rows={[
              ['일시', formatSchedule(post.recruit.date)],
              ['장소', post.recruit.place],
              ['급수', post.recruit.level],
              ['인원', `${post.recruit.people}명`],
            ]}
          />
        )}
        {post.event && (
          <InfoBox
            badge={<StatusBadge status={post.event.status} label={post.event.status === 'open' ? '접수 중' : undefined} />}
            rows={[
              ['기간', `${formatDate(post.event.start)} ~ ${formatDate(post.event.end)}`],
              ['지역', post.region],
            ]}
          />
        )}
        {post.review && (
          <InfoBox
            rows={[
              ['제품', post.review.product],
              ['평점', <Rating key="r" value={post.review.rating} readOnly size="small" aria-label={`평점 ${post.review.rating}점`} />],
            ]}
          />
        )}

        <Typography variant="body1" sx={{ mt: 3, whiteSpace: 'pre-wrap', fontSize: '1rem', lineHeight: 1.8 }}>
          {post.content}
        </Typography>

        <PostGallery images={post.images} />

        {/* 액션 바: 본문 아래, 모바일에서는 하단 고정 */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mt: 5,
            position: { xs: 'fixed', md: 'static' },
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10,
            p: { xs: 1.5, md: 0 },
            bgcolor: { xs: 'rgba(255,255,255,0.95)', md: 'transparent' },
            backdropFilter: { xs: 'blur(8px)', md: 'none' },
            borderTop: { xs: 1, md: 0 },
            borderColor: 'divider',
          }}
        >
          <LikeButton liked={liked} count={count} onToggle={toggle} disabledReason={mine ? '내 글에는 좋아요를 누를 수 없어요' : undefined} />
          <BookmarkButton postId={post.id} variant="pill" />
          <ActionBarButton icon={<ShareRoundedIcon sx={{ fontSize: 20 }} />} label="공유" onClick={share} />
          <Box sx={{ flex: 1 }} />
          {!mine && (
            <ActionBarButton
              icon={<OutlinedFlagRoundedIcon sx={{ fontSize: 20 }} />}
              label="신고"
              onClick={() => requireLogin(() => setReportOpen(true), '신고하려면 로그인이 필요해요.')}
            />
          )}
        </Box>
      </Box>

      <Divider sx={{ my: 5 }} />
      <CommentList postId={post.id} postAuthorId={post.authorId} />

      <ReportDialog open={reportOpen} target="게시글" onClose={() => setReportOpen(false)} />
      <ConfirmDialog
        open={deleteOpen}
        title="글을 삭제할까요?"
        description="삭제한 글은 되돌릴 수 없어요. (디자인 초안이라 실제로 삭제되지는 않아요)"
        confirmLabel="삭제"
        danger
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false)
          showToast('글을 삭제했어요. (디자인 초안)')
          navigate('/board')
        }}
      />
    </PageContainer>
  )
}
