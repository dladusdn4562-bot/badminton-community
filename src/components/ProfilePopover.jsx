import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Drawer from '@mui/material/Drawer'
import Popover from '@mui/material/Popover'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import UserAvatar from './UserAvatar.jsx'
import GradeBadge from './GradeBadge.jsx'
import { getUserStats } from '../data/posts.js'

// 닉네임·아바타를 누르면 프로필 카드를 연다. 데스크톱은 Popover, 모바일은 하단 시트.
// Enter로 열리고 Esc·바깥 클릭으로 닫힌다 (MUI 기본 동작)
export default function ProfilePopover({ user, avatarSize = 24, meta, nameVariant = 'body2' }) {
  const [anchor, setAnchor] = useState(null)
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))
  const open = Boolean(anchor)

  if (!user) {
    return (
      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'text.secondary' }}>
        <UserAvatar user={null} size={avatarSize} />
        <Typography variant={nameVariant}>탈퇴한 회원</Typography>
      </Box>
    )
  }

  const handleOpen = (e) => {
    e.stopPropagation()
    e.preventDefault()
    setAnchor(e.currentTarget)
  }
  const close = () => setAnchor(null)
  const stats = getUserStats(user)

  const card = (
    <Box sx={{ p: 2.25, width: { xs: '100%', sm: 300 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <UserAvatar user={user} size={48} />
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Typography variant="subtitle1" noWrap>
              {user.nickname}
            </Typography>
            <GradeBadge grade={user.grade} />
          </Box>
          <Typography variant="caption" color="text.secondary" noWrap component="p">
            {[user.region, user.club].filter(Boolean).join(' · ')}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', mt: 2, py: 1.25, borderRadius: '10px', bgcolor: 'background.soft', textAlign: 'center' }}
      >
        {[
          ['글', stats.posts],
          ['댓글', stats.comments],
          ['받은 좋아요', stats.likesReceived],
        ].map(([label, value]) => (
          <Box key={label}>
            <Typography variant="subtitle1">{value}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.25 }}>
              {label === '받은 좋아요' && <FavoriteRoundedIcon sx={{ fontSize: 12, color: 'heart.main' }} />}
              {label}
            </Typography>
          </Box>
        ))}
      </Box>
      <Button
        component={RouterLink}
        to={`/users/${encodeURIComponent(user.nickname)}`}
        onClick={close}
        variant="tinted"
        fullWidth
        endIcon={<ArrowForwardRoundedIcon />}
        sx={{ mt: 1.5 }}
      >
        프로필 보기
      </Button>
    </Box>
  )

  return (
    <>
      <ButtonBase
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${user.nickname} 프로필 열기`}
        sx={(theme) => ({
          position: 'relative',
          zIndex: 1,
          gap: 0.75,
          borderRadius: 999,
          pr: 0.5,
          '&:hover .nick': { color: 'primary.main', textDecoration: 'underline' },
          '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
        })}
      >
        <UserAvatar user={user} size={avatarSize} />
        <Typography className="nick" variant={nameVariant} sx={{ fontWeight: 700, color: 'text.primary' }}>
          {user.nickname}
        </Typography>
        {meta}
      </ButtonBase>
      {isMobile ? (
        <Drawer anchor="bottom" open={open} onClose={close} slotProps={{ paper: { sx: { borderRadius: '18px 18px 0 0', pb: 2 } } }}>
          <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: 2, bgcolor: 'grey.300', mx: 'auto', mt: 1.25 }} />
          {card}
        </Drawer>
      ) : (
        <Popover
          open={open}
          anchorEl={anchor}
          onClose={close}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          slotProps={{ paper: { sx: { mt: 1, boxShadow: 3, border: 1, borderColor: 'divider' } } }}
        >
          {card}
        </Popover>
      )}
    </>
  )
}
