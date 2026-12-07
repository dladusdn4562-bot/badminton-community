import { useEffect, useMemo, useRef, useState } from 'react'
import { Link as RouterLink, useLocation, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import PageContainer from '../components/PageContainer.jsx'
import CategoryChips from '../components/CategoryChips.jsx'
import PostRow from '../components/PostRow.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { getCategory } from '../data/categories.js'
import { PAGE_SIZE, POSTS, popularity } from '../data/posts.js'

const DESCRIPTIONS = {
  all: '클럽, 게스트, 대회, 장비 이야기를 한곳에서 나눠요.',
  free: '배드민턴에 관한 이야기라면 무엇이든 좋아요.',
  club: '우리 클럽을 소개하고 함께할 회원을 찾아보세요.',
  guest: '게스트 게임과 대회 파트너를 구해요.',
  event: '전국 대회와 생활체육 일정을 확인하세요.',
  review: '라켓, 스트링, 신발, 셔틀콕 솔직 후기.',
  tip: '기술, 규칙, 훈련 방법을 공유해요.',
}

export default function BoardPage() {
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const category = params.get('category') ?? 'all'
  const sort = params.get('sort') ?? 'latest'
  const query = params.get('q') ?? ''
  const [search, setSearch] = useState(query)
  const [limit, setLimit] = useState(PAGE_SIZE)
  const searchRef = useRef(null)

  // 헤더 검색 아이콘으로 들어오면 검색창에 포커스
  useEffect(() => {
    if (location.state?.focusSearch) searchRef.current?.focus()
  }, [location.state])

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next)
    setLimit(PAGE_SIZE)
  }

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = POSTS.filter((p) => category === 'all' || p.category === category).filter(
      (p) => !q || [p.title, p.content, p.region].some((text) => text.toLowerCase().includes(q)),
    )
    return sort === 'popular'
      ? list.sort((a, b) => popularity(b) - popularity(a))
      : list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }, [category, sort, query])

  const title = category === 'all' ? '전체 게시판' : getCategory(category)?.label

  return (
    <PageContainer>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="overline" color="primary" component="p">
            COMMUNITY BOARD
          </Typography>
          <Typography variant="h1" component="h1" sx={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.25rem)' }}>
            {title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 0.75 }}>
            {DESCRIPTIONS[category]}
          </Typography>
        </Box>
        {/* 데스크톱: 큰 원형 글쓰기 버튼 (콕뭉치) */}
        <ButtonBase
          component={RouterLink}
          to="/posts/new"
          aria-label="글쓰기"
          sx={(theme) => ({
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            gap: 0.5,
            width: 96,
            height: 96,
            flexShrink: 0,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            color: '#FFFFFF',
            fontWeight: 800,
            boxShadow: 3,
            transition: theme.motion.hover,
            '&:hover': { bgcolor: 'primary.dark', transform: 'translateY(-3px)' },
            '&.Mui-focusVisible': { outline: `3px solid ${theme.palette.blue[200]}` },
          })}
        >
          <EditRoundedIcon />
          글쓰기
        </ButtonBase>
      </Box>

      <CategoryChips value={category} onChange={(value) => update('category', value, 'all')} />

      <Box
        component="form"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          update('q', search.trim(), '')
        }}
        sx={{ display: 'flex', gap: 1, mt: 2, mb: 2 }}
      >
        <TextField
          inputRef={searchRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="제목, 내용, 지역으로 검색"
          size="small"
          fullWidth
          slotProps={{
            htmlInput: { 'aria-label': '게시글 검색' },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ color: 'grey.400' }} />
                </InputAdornment>
              ),
            },
          }}
          sx={{ '& .MuiOutlinedInput-root': { height: 44, bgcolor: 'grey.50' } }}
        />
        <TextField
          select
          size="small"
          value={sort}
          onChange={(e) => update('sort', e.target.value, 'latest')}
          slotProps={{ htmlInput: { 'aria-label': '정렬' } }}
          sx={{ minWidth: 110, '& .MuiOutlinedInput-root': { height: 44 } }}
        >
          <MenuItem value="latest">최신순</MenuItem>
          <MenuItem value="popular">인기순</MenuItem>
        </TextField>
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {query && <>‘{query}’ 검색 결과 · </>}글 {posts.length}개
      </Typography>

      <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
        {posts.length === 0 ? (
          <EmptyState
            title={query ? '검색 결과가 없어요.' : '아직 글이 없어요.'}
            description={query ? '다른 단어로 찾아보거나 지역 이름으로 검색해 보세요.' : '첫 번째 랠리를 시작해 보세요.'}
            action={
              <Button component={RouterLink} to="/posts/new" variant="contained">
                글쓰기
              </Button>
            }
          />
        ) : (
          posts.slice(0, limit).map((post) => <PostRow key={post.id} post={post} />)
        )}
      </Paper>

      {posts.length > limit && (
        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Button variant="outlined" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
            더 보기 ({posts.length - limit})
          </Button>
        </Box>
      )}

      {/* 모바일: 하단 고정 글쓰기 버튼 (메디랩 하단 바) */}
      <Box sx={{ display: { xs: 'block', md: 'none' }, position: 'fixed', left: 0, right: 0, bottom: 0, p: 2, bgcolor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', borderTop: 1, borderColor: 'divider', zIndex: 10 }}>
        <Button component={RouterLink} to="/posts/new" variant="contained" size="large" fullWidth startIcon={<EditRoundedIcon />}>
          글쓰기
        </Button>
      </Box>
    </PageContainer>
  )
}
