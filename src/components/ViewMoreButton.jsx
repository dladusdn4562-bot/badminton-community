import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded'

// 흰 pill + 라임 원형 화살표 (레퍼런스3의 View more 버튼)
export default function ViewMoreButton({ to, label = '더 보기' }) {
  return (
    <ButtonBase
      component={RouterLink}
      to={to}
      sx={(theme) => ({
        gap: 1.5,
        pl: 2.5,
        pr: 0.75,
        height: 48,
        flexShrink: 0,
        borderRadius: 999,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        boxShadow: 1,
        fontWeight: 700,
        fontSize: '0.875rem',
        color: 'text.primary',
        transition: theme.motion.hover,
        '& .arrow': { transition: theme.motion.hover },
        '&:hover': { boxShadow: 2, borderColor: 'grey.300' },
        '&:hover .arrow': { transform: 'rotate(45deg)' },
        '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
      })}
    >
      {label}
      <Box className="arrow" component="span" sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: 'lime.main', color: 'lime.text', display: 'grid', placeItems: 'center' }}>
        <NorthEastRoundedIcon sx={{ fontSize: 18 }} />
      </Box>
    </ButtonBase>
  )
}
