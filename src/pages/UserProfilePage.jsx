import { useMemo, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import PageContainer from '../components/PageContainer.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import PostRow from '../components/PostRow.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { CATEGORIES } from '../data/categories.js'
import { POSTS } from '../data/posts.js'
import { getUserByNickname } from '../data/users.js'
import useMockSession from '../hooks/useMockSession.js'

const STEP = 5

export default function UserProfilePage() {
  const { nickname } = useParams()
  const profile = getUserByNickname(nickname)
  if (!profile) {
    return (
      <PageContainer narrow sx={{ py: 10 }}>
        <EmptyState title="탈퇴했거나 찾을 수 없는 회원입니다." />
      </PageContainer>
    )
  }
  return <UserProfile key={profile.id} profile={profile} />
}

function UserProfile({ profile }) {
  const { user } = useMockSession()
  const [category, setCategory] = useState('all')
  const [limit, setLimit] = useState(STEP)
  const isMe = user?.id === profile.id

  const posts = useMemo(() => POSTS.filter((p) => p.authorId === profile.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [profile.id])
  const filtered = category === 'all' ? posts : posts.filter((p) => p.category === category)
  // 작성한 글이 있는 카테고리만 칩으로 보여 준다
  const chips = [{ id: 'all', label: '전체' }, ...CATEGORIES.filter((c) => posts.some((p) => p.category === c.id))]

  return (
    <PageContainer narrow>
      <ProfileHeader
        user={profile}
        action={
          isMe && (
            <Button component={RouterLink} to="/me" variant="outlined" startIcon={<EditRoundedIcon />} fullWidth>
              프로필 수정
            </Button>
          )
        }
      />

      <Box component="section" aria-labelledby="user-posts" sx={{ mt: 5 }}>
        <Typography id="user-posts" variant="h3" component="h2" sx={{ mb: 2 }}>
          작성한 글{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            {posts.length}
          </Box>
        </Typography>
        <CategoryChips
          items={chips}
          value={category}
          onChange={(value) => {
            setCategory(value)
            setLimit(STEP)
          }}
        />
        <Paper variant="outlined" sx={{ mt: 2, overflow: 'hidden' }}>
          {filtered.length === 0 ? (
            <EmptyState title="아직 작성한 글이 없어요." />
          ) : (
            filtered.slice(0, limit).map((post) => <PostRow key={post.id} post={post} />)
          )}
        </Paper>
        {filtered.length > limit && (
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button variant="outlined" onClick={() => setLimit((n) => n + STEP)}>
              더 보기
            </Button>
          </Box>
        )}
      </Box>
    </PageContainer>
  )
}
