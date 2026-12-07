import Box from '@mui/material/Box'
import { getCategory } from '../data/categories.js'

export default function CategoryBadge({ category }) {
  const c = getCategory(category)
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 1,
        height: 22,
        borderRadius: '6px',
        bgcolor: 'background.soft',
        border: 1,
        borderColor: 'divider',
        color: 'text.secondary',
        fontSize: '0.75rem',
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      {c?.label ?? '기타'}
    </Box>
  )
}
