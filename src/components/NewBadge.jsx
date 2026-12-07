import Box from '@mui/material/Box'

// 24시간 안에 올라온 글 표시 (레퍼런스2의 NEW 배지). 판단은 lib/format.js의 isNew

export default function NewBadge() {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 0.75,
        height: 18,
        borderRadius: '4px',
        bgcolor: 'heart.soft',
        color: 'heart.main',
        fontSize: '0.625rem',
        fontWeight: 800,
        letterSpacing: '0.04em',
        verticalAlign: 'middle',
        flexShrink: 0,
      }}
    >
      NEW
    </Box>
  )
}
