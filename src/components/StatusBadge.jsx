import Box from '@mui/material/Box'

// 모집 중: 라임 / 마감: 회색 / 예정: 블루 틴트
const STYLES = {
  open: { label: '모집 중', bgcolor: 'lime.main', color: 'lime.text' },
  closed: { label: '마감', bgcolor: 'grey.100', color: 'grey.500' },
  upcoming: { label: '접수 예정', bgcolor: 'blue.100', color: 'primary.main' },
}

export default function StatusBadge({ status, label }) {
  const style = STYLES[status] ?? STYLES.open
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        px: 1,
        height: 22,
        borderRadius: 999,
        fontSize: '0.75rem',
        fontWeight: 800,
        whiteSpace: 'nowrap',
        bgcolor: style.bgcolor,
        color: style.color,
      }}
    >
      {status === 'open' && (
        <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'lime.text' }} />
      )}
      {label ?? style.label}
    </Box>
  )
}
