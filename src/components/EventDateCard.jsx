import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import StatusBadge from './StatusBadge.jsx'
import { dateParts, formatDate } from '../lib/format.js'

// 홈 "다가오는 대회·일정": 왼쪽 큰 날짜 블록 (BWF 스타일)
export default function EventDateCard({ post }) {
  const { start, end, status } = post.event
  const { month, day, weekday } = dateParts(start)
  const sameDay = formatDate(start) === formatDate(end)
  const photo = post.images?.[0]
  return (
    <ButtonBase
      component={RouterLink}
      to={`/posts/${post.id}`}
      sx={(theme) => ({
        width: '100%',
        justifyContent: 'flex-start',
        textAlign: 'left',
        gap: 2,
        p: 1.5,
        borderRadius: `${theme.radius.card}px`,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        transition: theme.motion.hover,
        '&:hover': { borderColor: 'blue.200', boxShadow: 2 },
        '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}` },
      })}
    >
      <Box sx={{ flexShrink: 0, width: 68, py: 1.25, borderRadius: '12px', bgcolor: 'navy', color: '#FFFFFF', textAlign: 'center' }}>
        <Typography variant="caption" sx={{ display: 'block', color: 'lime.main', fontWeight: 700 }}>
          {month}
        </Typography>
        <Typography sx={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1.1 }}>{day}</Typography>
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          {weekday}
        </Typography>
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <StatusBadge status={status} label={status === 'open' ? '접수 중' : undefined} />
        <Typography variant="subtitle1" sx={{ mt: 0.75, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {post.title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {post.region} · {sameDay ? formatDate(start) : `${formatDate(start)} ~ ${formatDate(end).slice(5)}`}
        </Typography>
      </Box>
      {photo && (
        <Box
          component="img"
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          sx={{ display: { xs: 'none', sm: 'block' }, flexShrink: 0, width: 76, height: 76, objectFit: 'cover', borderRadius: '12px' }}
        />
      )}
    </ButtonBase>
  )
}
