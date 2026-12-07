import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import UserAvatar from './UserAvatar.jsx'
import GradeBadge from './GradeBadge.jsx'
import { getUserStats } from '../data/posts.js'
import { formatMonth } from '../lib/format.js'

// 공개 프로필·마이페이지 공통 헤더: 아바타, 닉네임, 급수, 지역·클럽·가입월, 소개, 활동 수치
export default function ProfileHeader({ user, action }) {
  const stats = getUserStats(user)
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: '18px', background: 'linear-gradient(135deg, #F5F9FF 0%, #FFFFFF 60%)' }}>
      <Box sx={{ display: 'flex', gap: { xs: 2, sm: 3 }, alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' } }}>
        <UserAvatar user={user} size={88} sx={{ boxShadow: 2, border: '4px solid #FFFFFF' }} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h2" component="h1">
              {user.nickname}
            </Typography>
            <GradeBadge grade={user.grade} />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {[user.region, user.club, `${formatMonth(user.joinedAt)} 가입`].filter(Boolean).join(' · ')}
          </Typography>
          {user.bio && (
            <Typography variant="body1" sx={{ mt: 1.25 }}>
              “{user.bio}”
            </Typography>
          )}
          <Box component="dl" sx={{ display: 'flex', gap: 3, mt: 2, mb: 0 }}>
            {[
              ['글', stats.posts],
              ['댓글', stats.comments],
              ['받은 좋아요', stats.likesReceived],
            ].map(([label, value]) => (
              <Box key={label} sx={{ display: 'flex', flexDirection: 'column-reverse' }}>
                <Typography component="dt" variant="caption" color="text.secondary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.25 }}>
                  {label === '받은 좋아요' && <FavoriteRoundedIcon sx={{ fontSize: 12, color: 'heart.main' }} />}
                  {label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontSize: '1.25rem', fontWeight: 800 }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
        {action && <Box sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' } }}>{action}</Box>}
      </Box>
    </Paper>
  )
}
