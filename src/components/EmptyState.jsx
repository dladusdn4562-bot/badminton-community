import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import SportsTennisRoundedIcon from '@mui/icons-material/SportsTennisRounded'

// 빈 화면 문구는 사용자 목소리로 (메디랩)
export default function EmptyState({ title, description, action }) {
  return (
    <Box sx={{ textAlign: 'center', py: 8, px: 2 }}>
      <Box
        sx={{
          width: 64,
          height: 64,
          mx: 'auto',
          mb: 2,
          borderRadius: '50%',
          bgcolor: 'blue.100',
          color: 'primary.main',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <SportsTennisRoundedIcon />
      </Box>
      <Typography variant="subtitle1">{title}</Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
    </Box>
  )
}
