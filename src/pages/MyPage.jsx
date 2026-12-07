import { useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import PageContainer from '../components/PageContainer.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import ProfileEditDialog from '../components/ProfileEditDialog.jsx'
import PostRow from '../components/PostRow.jsx'
import SavedPostRow from '../components/SavedPostRow.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { POSTS, getPost } from '../data/posts.js'
import { COMMENTS } from '../data/comments.js'
import { relativeTime } from '../lib/format.js'
import useMockSession from '../hooks/useMockSession.js'
import { useLikedPostIds, useSavedList } from '../hooks/useReactions.js'

const TABS = [
  { id: 'posts', label: '내가 쓴 글' },
  { id: 'comments', label: '내 댓글' },
  { id: 'likes', label: '좋아요한 글' },
  { id: 'saved', label: '저장한 글' },
]

const EMPTY = {
  posts: ['아직 쓴 글이 없어요.', '첫 번째 랠리를 시작해 보세요.'],
  comments: ['아직 남긴 댓글이 없어요.', '궁금한 글에 먼저 말을 걸어 보세요.'],
  likes: ['아직 좋아요한 글이 없어요.', '마음에 드는 글에 ♥를 눌러 보세요.'],
  saved: ['아직 저장한 글이 없어요.', '마음에 드는 글을 🔖로 저장해 보세요.'],
}

export default function MyPage() {
  const { user } = useMockSession()
  const [params, setParams] = useSearchParams()
  const [editOpen, setEditOpen] = useState(false)
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'posts'
  const likedIds = useLikedPostIds()
  const saved = useSavedList()

  const myPosts = POSTS.filter((p) => p.authorId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const myComments = COMMENTS.filter((c) => c.authorId === user.id && !c.deleted).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const likedPosts = POSTS.filter((p) => likedIds.has(p.id))

  const counts = { posts: myPosts.length, comments: myComments.length, likes: likedPosts.length, saved: saved.length }

  const renderTab = () => {
    if (counts[tab] === 0) {
      const [title, description] = EMPTY[tab]
      return <EmptyState title={title} description={description} />
    }
    if (tab === 'posts') return myPosts.map((post) => <PostRow key={post.id} post={post} />)
    if (tab === 'likes') return likedPosts.map((post) => <PostRow key={post.id} post={post} />)
    if (tab === 'saved') return saved.map((b) => <SavedPostRow key={b.postId} bookmark={b} />)
    return myComments.map((c) => {
      const post = getPost(c.postId)
      return (
        <Box key={c.id} sx={{ px: { xs: 2, sm: 3 }, py: 2, '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' } }}>
          <Typography variant="body1">{c.content}</Typography>
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 0.5 }}>
            <Box component={RouterLink} to={`/posts/${c.postId}`} sx={{ color: 'primary.main', fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
              {post?.title ?? '삭제된 글'}
            </Box>{' '}
            · {relativeTime(c.createdAt)}
          </Typography>
        </Box>
      )
    })
  }

  return (
    <PageContainer narrow>
      <Typography variant="overline" color="primary" component="p" sx={{ mb: 1 }}>
        MY PAGE
      </Typography>
      <ProfileHeader
        user={user}
        action={
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button variant="contained" startIcon={<EditRoundedIcon />} onClick={() => setEditOpen(true)}>
              프로필 수정
            </Button>
            <Button component={RouterLink} to={`/users/${encodeURIComponent(user.nickname)}`} variant="tinted" startIcon={<VisibilityOutlinedIcon />}>
              내 프로필 미리보기
            </Button>
          </Box>
        }
      />

      <Tabs
        value={tab}
        onChange={(_, value) => setParams({ tab: value })}
        variant="scrollable"
        allowScrollButtonsMobile
        aria-label="마이페이지 탭"
        sx={{ mt: 4, borderBottom: 1, borderColor: 'divider' }}
      >
        {TABS.map((t) => (
          <Tab key={t.id} value={t.id} label={`${t.label} ${counts[t.id]}`} id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} />
        ))}
      </Tabs>
      <Paper variant="outlined" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} sx={{ mt: 2, overflow: 'hidden' }}>
        {renderTab()}
      </Paper>

      <ProfileEditDialog key={String(editOpen)} open={editOpen} user={user} onClose={() => setEditOpen(false)} />
    </PageContainer>
  )
}
