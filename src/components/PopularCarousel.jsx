import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import useMediaQuery from '@mui/material/useMediaQuery'
import PauseRoundedIcon from '@mui/icons-material/PauseRounded'
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import PopularCard from './PopularCard.jsx'
import { assignCovers } from '../data/photos.js'

const INTERVAL = 4000

const controlSx = (theme) => ({
  width: 44,
  height: 44,
  bgcolor: 'grey.100',
  color: 'text.primary',
  transition: theme.motion.hover,
  '&:hover': { bgcolor: 'grey.200' },
  '&.Mui-disabled': { bgcolor: 'grey.50', color: 'grey.300' },
})

// 가로 카드 캐러셀: 오른쪽 화면 끝까지 이어지고(레퍼런스1), 칩 옆에 일시정지·이전·다음 버튼(레퍼런스3)
// 4초마다 자동으로 넘기되, 마우스를 올리거나 키보드 포커스가 있거나 '동작 줄이기' 설정이면 멈춘다
export default function PopularCarousel({ posts, toolbar }) {
  const trackRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const [holding, setHolding] = useState(false)
  const [edge, setEdge] = useState({ start: true, end: false })
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const autoplay = !paused && !holding && !reduceMotion
  const covers = useMemo(() => assignCovers(posts), [posts])

  const updateEdge = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  // 카드 시작 위치로 정확히 이동한다 (scrollBy를 연달아 쓰면 스크롤 스냅과 충돌해 튀는 문제 방지)
  const goTo = useCallback(
    (dir, wrap = false) => {
      const el = trackRef.current
      const items = el ? [...el.children] : []
      if (items.length === 0) return
      const base = items[0].offsetLeft
      const offsets = items.map((item) => item.offsetLeft - base)
      const maxScroll = el.scrollWidth - el.clientWidth
      const current = offsets.reduce((best, x, i) => (Math.abs(x - el.scrollLeft) < Math.abs(offsets[best] - el.scrollLeft) ? i : best), 0)
      const atEnd = el.scrollLeft >= maxScroll - 4
      const next = dir > 0 && atEnd ? (wrap ? 0 : current) : Math.min(Math.max(current + dir, 0), items.length - 1)
      el.scrollTo({ left: Math.min(offsets[next], maxScroll), behavior: reduceMotion ? 'auto' : 'smooth' })
    },
    [reduceMotion],
  )

  const move = (dir) => goTo(dir)

  // 카테고리가 바뀌면 처음으로
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 })
    updateEdge()
  }, [posts, updateEdge])

  useEffect(() => {
    if (!autoplay) return undefined
    // 끝에 닿으면 처음으로 돌아간다
    const id = setInterval(() => goTo(1, true), INTERVAL)
    return () => clearInterval(id)
  }, [autoplay, goTo])

  return (
    <Box
      component="div"
      role="region"
      aria-roledescription="carousel"
      aria-label="인기 글"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHolding(false)}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>{toolbar}</Box>
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
          <IconButton
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? '자동 넘김 재생' : '자동 넘김 멈춤'}
            aria-pressed={paused}
            size="small"
            sx={{ width: 32, height: 32, bgcolor: 'navy', color: '#FFFFFF', '&:hover': { bgcolor: 'primary.main' } }}
          >
            {paused ? <PlayArrowRoundedIcon sx={{ fontSize: 18 }} /> : <PauseRoundedIcon sx={{ fontSize: 18 }} />}
          </IconButton>
          <IconButton onClick={() => move(-1)} disabled={edge.start} aria-label="이전 글" sx={controlSx}>
            <ArrowBackRoundedIcon />
          </IconButton>
          <IconButton onClick={() => move(1)} disabled={edge.end} aria-label="다음 글" sx={controlSx}>
            <ArrowForwardRoundedIcon />
          </IconButton>
        </Box>
      </Box>

      {/* 페이지 폭을 넘어 화면 오른쪽 끝까지 이어지는 트랙 */}
      <Box
        ref={trackRef}
        onScroll={updateEdge}
        tabIndex={0}
        aria-label="인기 글 목록, 좌우로 스크롤"
        sx={(theme) => ({
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          mr: 'calc((100vw - 100%) / -2)',
          pr: 'calc((100vw - 100%) / 2)',
          py: 1,
          '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 4, borderRadius: 2 },
        })}
      >
        {posts.map((post, i) => (
          <Box
            key={post.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${posts.length}`}
            sx={{ flex: '0 0 auto', width: { xs: '78%', sm: 280, md: 300 }, scrollSnapAlign: 'start' }}
          >
            <PopularCard post={post} rank={i + 1} cover={covers[post.id]} />
          </Box>
        ))}
      </Box>
    </Box>
  )
}
