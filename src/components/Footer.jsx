import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'navy', color: 'rgba(255,255,255,0.7)', mt: 8, pb: { xs: 10, md: 0 } }}>
      <Box sx={(theme) => ({ maxWidth: theme.layout.maxWidth, mx: 'auto', px: 3, py: 5, display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'space-between' })}>
        <Box>
          <Logo inverse />
          <Typography variant="body2" sx={{ mt: 1.5 }}>
            함께 칠 클럽과 파트너를 찾는 배드민턴 커뮤니티
          </Typography>
          <Typography variant="caption" component="p" sx={{ mt: 0.5, color: 'lime.main', fontWeight: 700 }}>
            디자인 초안 · 데이터는 저장되지 않아요
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
          {['이용약관', '개인정보처리방침', '운영정책'].map((label) => (
            <Link key={label} href="#" underline="hover" color="inherit" variant="body2" onClick={(e) => e.preventDefault()}>
              {label}
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
