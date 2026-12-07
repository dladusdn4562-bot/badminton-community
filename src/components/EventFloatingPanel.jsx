import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Drawer from '@mui/material/Drawer'
import Fab from '@mui/material/Fab'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import EventDateCard from './EventDateCard.jsx'
import { dateParts } from '../lib/format.js'

const TOP = 88 // 헤더(64) 아래 여백
const WIDTH = 232

// 작은 날짜 블록 + 제목 한 줄 목록
function MiniList({ events, onNavigate }) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {events.map((post) => {
        const { month, day } = dateParts(post.event.start)
        return (
          <Box component="li" key={post.id}>
            <Box
              component={RouterLink}
              to={`/posts/${post.id}`}
              onClick={onNavigate}
              sx={(theme) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                px: 1,
                py: 1,
                borderRadius: '10px',
                textDecoration: 'none',
                color: 'inherit',
                transition: theme.motion.hover,
                '&:hover': { bgcolor: 'background.soft' },
                '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}` },
              })}
            >
              <Box sx={{ flexShrink: 0, width: 42, py: 0.5, borderRadius: '8px', bgcolor: 'navy', color: '#FFFFFF', textAlign: 'center', lineHeight: 1.1 }}>
                <Box component="span" sx={{ display: 'block', fontSize: '0.625rem', fontWeight: 700, color: 'lime.main' }}>
                  {month}
                </Box>
                <Box component="span" sx={{ display: 'block', fontSize: '1.0625rem', fontWeight: 800 }}>
                  {day}
                </Box>
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>
                  {post.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap component="p">
                  {post.region}
                </Typography>
              </Box>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

// 다가오는 대회·일정: 화면 오른쪽 끝에 붙어 스크롤을 따라다니는 작은 패널
// 1600px 이상: 펼친 채 본문 옆 여백에 / 900~1599px: 세로 탭으로 접어 두었다가 누르면 펼침 / 모바일: 원형 버튼 → 하단 시트
export default function EventFloatingPanel({ events }) {
  const wide = useMediaQuery('(min-width:1600px)')
  const desktop = useMediaQuery((theme) => theme.breakpoints.up('md'))
  const [manualOpen, setManualOpen] = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const open = manualOpen ?? wide

  if (events.length === 0) return null

  if (!desktop) {
    return (
      <>
        <Fab
          onClick={() => setSheetOpen(true)}
          aria-label={`다가오는 대회·일정 ${events.length}개 보기`}
          sx={{ position: 'fixed', right: 16, bottom: 24, zIndex: 1050, bgcolor: 'navy', color: '#FFFFFF', '&:hover': { bgcolor: 'primary.main' } }}
        >
          <EventRoundedIcon />
          <Box component="span" aria-hidden sx={{ position: 'absolute', top: -2, right: -2, minWidth: 20, height: 20, px: 0.5, borderRadius: 999, bgcolor: 'lime.main', color: 'lime.text', fontSize: '0.6875rem', fontWeight: 800, display: 'grid', placeItems: 'center' }}>
            {events.length}
          </Box>
        </Fab>
        <Drawer anchor="bottom" open={sheetOpen} onClose={() => setSheetOpen(false)} slotProps={{ paper: { sx: { borderRadius: '18px 18px 0 0', p: 2, pb: 3 } } }}>
          <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: 2, bgcolor: 'grey.300', mx: 'auto', mb: 2 }} />
          <Typography variant="overline" color="primary" component="p">
            UPCOMING
          </Typography>
          <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
            다가오는 대회·일정
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }} onClick={() => setSheetOpen(false)}>
            {events.map((post) => (
              <EventDateCard key={post.id} post={post} />
            ))}
          </Box>
        </Drawer>
      </>
    )
  }

  if (!open) {
    return (
      <ButtonBase
        onClick={() => setManualOpen(true)}
        aria-expanded={false}
        aria-label={`다가오는 대회·일정 ${events.length}개 펼치기`}
        sx={(theme) => ({
          position: 'fixed',
          top: TOP,
          right: 0,
          zIndex: 1050,
          flexDirection: 'column',
          gap: 1,
          py: 2,
          px: 1,
          borderRadius: '14px 0 0 14px',
          bgcolor: 'navy',
          color: '#FFFFFF',
          boxShadow: 3,
          transition: theme.motion.hover,
          '&:hover': { bgcolor: 'primary.main', pr: 1.5 },
          '&.Mui-focusVisible': { outline: `3px solid ${theme.palette.blue[200]}` },
        })}
      >
        <EventRoundedIcon sx={{ fontSize: 20 }} />
        <Box component="span" sx={{ writingMode: 'vertical-rl', fontWeight: 700, fontSize: '0.8125rem', letterSpacing: '0.08em' }}>
          대회·일정
        </Box>
        <Box component="span" sx={{ minWidth: 22, height: 22, borderRadius: 999, bgcolor: 'lime.main', color: 'lime.text', fontSize: '0.75rem', fontWeight: 800, display: 'grid', placeItems: 'center' }}>
          {events.length}
        </Box>
      </ButtonBase>
    )
  }

  return (
    <Paper
      component="aside"
      aria-labelledby="floating-event-title"
      elevation={0}
      sx={{ position: 'fixed', top: TOP, right: 16, zIndex: 1050, width: WIDTH, p: 1.25, borderRadius: '16px', border: 1, borderColor: 'divider', boxShadow: 3 }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, pt: 0.5, pb: 0.75 }}>
        <Box>
          <Typography variant="overline" color="primary" component="p" sx={{ fontSize: '0.625rem', lineHeight: 1.4 }}>
            UPCOMING
          </Typography>
          <Typography id="floating-event-title" variant="subtitle2" component="h2" sx={{ fontWeight: 800 }}>
            다가오는 대회·일정
          </Typography>
        </Box>
        <IconButton size="small" onClick={() => setManualOpen(false)} aria-label="대회·일정 패널 접기" aria-expanded>
          <ChevronRightRoundedIcon />
        </IconButton>
      </Box>
      <MiniList events={events} />
      <Link
        component={RouterLink}
        to="/board?category=event"
        underline="none"
        sx={{ display: 'block', mt: 0.5, py: 1, borderRadius: '10px', textAlign: 'center', fontSize: '0.8125rem', fontWeight: 700, bgcolor: 'blue.100', '&:hover': { bgcolor: 'blue.200' } }}
      >
        대회·일정 전체 보기
      </Link>
    </Paper>
  )
}
