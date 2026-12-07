import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import { CATEGORIES } from '../data/categories.js'

const ALL = [{ id: 'all', label: '전체' }, ...CATEGORIES]

// 활성 칩은 네이비 채움 (콕뭉치 커뮤니티 패턴)
export default function CategoryChips({ value = 'all', onChange, items = ALL }) {
  return (
    <Box
      role="tablist"
      aria-label="카테고리"
      sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 0.5, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
    >
      {items.map((item) => {
        const active = value === item.id
        return (
          <ButtonBase
            key={item.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            sx={(theme) => ({
              flexShrink: 0,
              px: 1.75,
              height: 38,
              borderRadius: `${theme.radius.chip}px`,
              border: 1,
              borderColor: active ? 'navy' : 'divider',
              bgcolor: active ? 'navy' : 'background.paper',
              color: active ? '#FFFFFF' : 'text.secondary',
              fontSize: '0.875rem',
              fontWeight: 700,
              transition: theme.motion.hover,
              '&:hover': { borderColor: active ? 'navy' : 'grey.300', color: active ? '#FFFFFF' : 'text.primary' },
              '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
            })}
          >
            {item.label}
          </ButtonBase>
        )
      })}
    </Box>
  )
}
