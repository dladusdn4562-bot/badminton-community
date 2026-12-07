import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Typography from '@mui/material/Typography'
import EventRoundedIcon from '@mui/icons-material/EventRounded'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import StatusBadge from './StatusBadge.jsx'
import CategoryBadge from './CategoryBadge.jsx'
import { formatSchedule } from '../lib/format.js'

// 홈 "지금 모집 중" 카드
export default function RecruitCard({ post }) {
  const { recruit } = post
  const photo = post.images?.[0]
  const rows = [
    [EventRoundedIcon, formatSchedule(recruit.date)],
    [PlaceOutlinedIcon, recruit.place],
    [GroupsOutlinedIcon, `${recruit.level} · ${recruit.people}명`],
  ]
  return (
    <Card
      variant="outlined"
      sx={(theme) => ({
        height: '100%',
        borderRadius: `${theme.radius.cardLg}px`,
        transition: theme.motion.hover,
        '&:hover': { transform: 'translateY(-4px)', boxShadow: 3, borderColor: 'blue.200' },
        '&:hover .recruit-photo': { transform: 'scale(1.05)' },
      })}
    >
      <CardActionArea component={RouterLink} to={`/posts/${post.id}`} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
        {/* 첨부 사진이 없으면 블루 그라디언트로 채운다 */}
        <Box sx={{ height: 140, bgcolor: 'blue.100', background: photo ? undefined : 'linear-gradient(135deg, #0B50CC 0%, #071E3D 100%)', overflow: 'hidden' }}>
          {photo && (
            <Box
              component="img"
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="recruit-photo"
              sx={(theme) => ({ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: theme.motion.hover })}
            />
          )}
        </Box>
        <Box sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', gap: 0.75, mb: 1.5 }}>
          <StatusBadge status={recruit.status} />
          <CategoryBadge category={post.category} />
        </Box>
        <Typography variant="h4" component="h3" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '2.9em' }}>
          {post.title}
        </Typography>
        <Box sx={{ mt: 'auto', pt: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {rows.map(([Icon, text]) => (
            <Typography key={text} variant="body2" color="text.secondary" noWrap sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <Icon sx={{ fontSize: 16, color: 'primary.main' }} aria-hidden />
              {text}
            </Typography>
          ))}
        </Box>
        </Box>
      </CardActionArea>
    </Card>
  )
}
