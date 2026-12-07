import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Tooltip from '@mui/material/Tooltip'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import useMockSession from '../hooks/useMockSession.js'

// 빈 하트 → 레드 하트 채움 + pop 효과. variant: pill(액션바) / text(댓글)
export default function LikeButton({ liked, count, onToggle, disabledReason, variant = 'pill', label = '좋아요' }) {
  const { requireLogin } = useMockSession()
  const [popKey, setPopKey] = useState(0)
  const disabled = Boolean(disabledReason)

  const handleClick = () => {
    requireLogin(() => {
      onToggle()
      setPopKey((k) => k + 1)
    }, '좋아요를 누르려면 로그인이 필요해요.')
  }

  const Icon = liked ? FavoriteRoundedIcon : FavoriteBorderRoundedIcon
  const pill = variant === 'pill'

  const button = (
    <ButtonBase
      onClick={handleClick}
      disabled={disabled}
      aria-pressed={liked}
      aria-label={`${label} ${count}개${liked ? ', 누름' : ''}`}
      sx={(theme) => ({
        gap: 0.75,
        px: pill ? 2 : 0.5,
        height: pill ? 42 : 28,
        borderRadius: 999,
        border: pill ? 1 : 0,
        borderColor: liked ? 'heart.main' : 'divider',
        bgcolor: pill && liked ? 'heart.soft' : 'transparent',
        color: liked ? 'heart.main' : 'text.secondary',
        fontWeight: 700,
        fontSize: pill ? '0.9375rem' : '0.8125rem',
        transition: theme.motion.hover,
        '&:hover': { color: 'heart.main', borderColor: 'heart.main' },
        '&.Mui-disabled': { color: 'grey.400', borderColor: 'divider' },
        '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
      })}
    >
      <Box key={popKey} component="span" sx={{ display: 'inline-flex', animation: popKey ? 'pop 300ms ease-in-out' : 'none' }}>
        <Icon sx={{ fontSize: pill ? 20 : 16 }} />
      </Box>
      {pill && <span>{label}</span>}
      <span>{count}</span>
    </ButtonBase>
  )

  if (!disabled) return button
  return (
    <Tooltip title={disabledReason}>
      <span>{button}</span>
    </Tooltip>
  )
}
