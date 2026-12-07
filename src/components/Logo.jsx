import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// 셔틀콕 모양 로고 + 워드마크
export default function Logo({ inverse }) {
  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label="셔틀톡 홈"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: inverse ? '#FFFFFF' : 'text.primary' }}
    >
      <Box component="svg" viewBox="0 0 32 32" aria-hidden sx={{ width: 30, height: 30 }}>
        <rect width="32" height="32" rx="9" fill="#0B50CC" />
        <path d="M16 25a3 3 0 0 0 3-3l3-12-6 3-6-3 3 12a3 3 0 0 0 3 3z" fill="#fff" />
        <circle cx="16" cy="23" r="2.4" fill="#B5E61D" />
      </Box>
      <Typography component="span" sx={{ fontWeight: 800, fontSize: '1.125rem', letterSpacing: '-0.02em' }}>
        셔틀톡
      </Typography>
    </Box>
  )
}
