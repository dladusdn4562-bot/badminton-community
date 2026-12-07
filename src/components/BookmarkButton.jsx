import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import IconButton from '@mui/material/IconButton'
import BookmarkRoundedIcon from '@mui/icons-material/BookmarkRounded'
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded'
import useMockSession from '../hooks/useMockSession.js'
import { useBookmark } from '../hooks/useReactions.js'
import { showToast } from '../hooks/useToast.js'

// 저장(북마크)은 비공개라 숫자를 보여 주지 않는다. variant: icon(목록) / pill(액션바)
export default function BookmarkButton({ postId, variant = 'icon' }) {
  const { saved, toggle } = useBookmark(postId)
  const { requireLogin } = useMockSession()
  const [popKey, setPopKey] = useState(0)

  const handleClick = (e) => {
    e.stopPropagation()
    requireLogin(() => {
      const nowSaved = toggle()
      setPopKey((k) => k + 1)
      if (nowSaved) showToast('저장했어요. 마이페이지에서 볼 수 있어요.', { label: '저장한 글', to: '/me?tab=saved' })
      else showToast('저장을 취소했어요.')
    }, '글을 저장하려면 로그인이 필요해요.')
  }

  const Icon = saved ? BookmarkRoundedIcon : BookmarkBorderRoundedIcon
  const icon = (
    <Box key={popKey} component="span" sx={{ display: 'inline-flex', animation: popKey ? 'pop 300ms ease-in-out' : 'none' }}>
      <Icon sx={{ fontSize: 20 }} />
    </Box>
  )

  if (variant === 'icon') {
    return (
      <IconButton
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={saved ? '저장 취소' : '저장'}
        size="small"
        sx={{ color: saved ? 'primary.main' : 'grey.400', position: 'relative', zIndex: 1, '&:hover': { color: 'primary.main' } }}
      >
        {icon}
      </IconButton>
    )
  }

  return (
    <ButtonBase
      onClick={handleClick}
      aria-pressed={saved}
      sx={(theme) => ({
        gap: 0.75,
        px: 2,
        height: 42,
        borderRadius: 999,
        border: 1,
        borderColor: saved ? 'primary.main' : 'divider',
        bgcolor: saved ? 'blue.100' : 'transparent',
        color: saved ? 'primary.main' : 'text.secondary',
        fontWeight: 700,
        fontSize: '0.9375rem',
        transition: theme.motion.hover,
        '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
        '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
      })}
    >
      {icon}
      {saved ? '저장됨' : '저장'}
    </ButtonBase>
  )
}
