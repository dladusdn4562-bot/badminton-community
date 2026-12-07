import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import PageContainer from '../components/PageContainer.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import RecruitCard from '../components/RecruitCard.jsx'
import EventDateCard from '../components/EventDateCard.jsx'
import PostRow from '../components/PostRow.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { POSTS, popularity } from '../data/posts.js'
import { PHOTOS } from '../data/photos.js'

// 받침에 맞게 조사를 붙여 둔다 (클럽을 / 파트너를 / 게스트를)
const KEYWORDS = ['클럽을', '파트너를', '게스트를']

const recruiting = POSTS.filter((p) => p.recruit?.status === 'open')
  .sort((a, b) => a.recruit.date.localeCompare(b.recruit.date))
  .slice(0, 4)
const popular = [...POSTS].sort((a, b) => popularity(b) - popularity(a)).slice(0, 5)
const events = POSTS.filter((p) => p.event).sort((a, b) => a.event.start.localeCompare(b.event.start))

// 히어로 순환 키워드 (토스 플레이스)
function RotatingKeyword() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % KEYWORDS.length), 2200)
    return () => clearInterval(id)
  }, [])
  return (
    <Box component="span" sx={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', color: 'primary.main' }}>
      <Box key={index} component="span" sx={{ display: 'inline-block', animation: 'rise 450ms cubic-bezier(0.4, 0, 0.2, 1)' }}>
        {KEYWORDS[index]}
      </Box>
    </Box>
  )
}

// 히어로 오른쪽: 큰 경기 사진 + 그 위에 모집·대회 미리보기 카드 (데스크톱만)
function HeroVisual() {
  const { src, alt } = PHOTOS.heroSmash
  return (
    <Box sx={{ position: 'relative', height: { xs: 240, sm: 320, md: 440 } }}>
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '60% 40%', borderRadius: { xs: '18px', md: '28px' }, boxShadow: 3, display: 'block' }}
      />
      <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' } }}>
        <HeroCards />
      </Box>
    </Box>
  )
}

function HeroCards() {
  return (
    <>
      <Paper sx={{ position: 'absolute', top: -18, right: 16, width: 260, p: 2.5, borderRadius: '18px', boxShadow: 4, transform: 'rotate(3deg)' }}>
        <StatusBadge status="open" />
        <Typography variant="subtitle1" sx={{ mt: 1 }}>
          토요일 오전 송파 복식 게스트 2명
        </Typography>
        <Typography variant="caption" color="text.secondary">
          12/12(토) 10:00 · C~D조
        </Typography>
      </Paper>
      <Paper sx={{ position: 'absolute', bottom: -22, left: -24, width: 240, p: 2.5, borderRadius: '18px', boxShadow: 4, transform: 'rotate(-3deg)', bgcolor: 'navy', color: '#FFFFFF' }}>
        <Typography variant="overline" sx={{ color: 'lime.main' }}>
          TOURNAMENT
        </Typography>
        <Typography variant="subtitle1">송년 생활체육 대회</Typography>
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          12.20 ~ 12.21 · 대전
        </Typography>
      </Paper>
    </>
  )
}

export default function HomePage() {
  return (
    <>
      <Box component="section" aria-labelledby="hero-title" sx={{ background: 'linear-gradient(180deg, #F5F9FF 0%, #FFFFFF 100%)', borderBottom: 1, borderColor: 'divider' }}>
        <PageContainer sx={{ py: { xs: 6, md: 10 } }}>
          <Grid container spacing={4} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="overline" color="primary" component="p">
                SHUTTLE TALK COMMUNITY
              </Typography>
              <Typography id="hero-title" variant="h1" sx={{ mt: 1 }}>
                함께 칠 <RotatingKeyword />
                <br />
                찾는 곳, 셔틀톡
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 2, maxWidth: 440 }}>
                단톡방에 흩어진 게스트 모집, 대회 소식, 장비 후기를 한곳에서. 내 지역과 급수에 맞는 사람을 찾아보세요.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 4, flexWrap: 'wrap' }}>
                <Button component={RouterLink} to="/posts/new" variant="contained" size="large" startIcon={<EditRoundedIcon />}>
                  글쓰기
                </Button>
                <Button component={RouterLink} to="/board" variant="tinted" size="large">
                  둘러보기
                </Button>
              </Box>
              <Box sx={{ display: 'flex', gap: 4, mt: 5 }}>
                {[
                  ['12,480', '함께하는 회원'],
                  ['86', '오늘 올라온 글'],
                  ['214', '모집 중인 게임'],
                ].map(([value, label]) => (
                  <Box key={label}>
                    <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{value}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <HeroVisual />
            </Grid>
          </Grid>
        </PageContainer>
      </Box>

      <PageContainer>
        <Box component="section" aria-labelledby="recruit-title" sx={{ mb: 7 }}>
          <SectionHeading
            id="recruit-title"
            eyebrow="RECRUITING NOW"
            title="지금 모집 중"
            action={
              <Button component={RouterLink} to="/board?category=guest" endIcon={<ArrowForwardRoundedIcon />} size="small">
                전체 보기
              </Button>
            }
          />
          <Grid container spacing={2}>
            {recruiting.map((post) => (
              <Grid key={post.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <RecruitCard post={post} />
              </Grid>
            ))}
          </Grid>
        </Box>

        <Grid container spacing={4}>
          <Grid component="section" aria-labelledby="popular-title" size={{ xs: 12, md: 7 }}>
            <SectionHeading
              id="popular-title"
              eyebrow="POPULAR"
              title="인기 글"
              action={
                <Button component={RouterLink} to="/board?sort=popular" endIcon={<ArrowForwardRoundedIcon />} size="small">
                  더 보기
                </Button>
              }
            />
            <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
              {popular.map((post) => (
                <PostRow key={post.id} post={post} />
              ))}
            </Paper>
          </Grid>
          <Grid component="section" aria-labelledby="event-title" size={{ xs: 12, md: 5 }}>
            <SectionHeading id="event-title" eyebrow="UPCOMING" title="다가오는 대회·일정" />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {events.map((post) => (
                <EventDateCard key={post.id} post={post} />
              ))}
            </Box>
          </Grid>
        </Grid>
      </PageContainer>
    </>
  )
}
