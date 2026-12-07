import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

function KakaoIcon() {
  return (
    <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={{ width: 20, height: 20 }}>
      <path fill="#191919" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.6c-.1.3.3.6.6.4l4.3-2.9c.5.1.9.1 1.4.1 5.5 0 10-3.6 10-8S17.5 3 12 3z" />
    </Box>
  )
}

function GoogleIcon() {
  return (
    <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={{ width: 18, height: 18 }}>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1 .7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9h-4v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
    </Box>
  )
}

// 소셜 로그인 버튼을 먼저 둔다. 카카오 #FEE500, 구글은 흰 바탕 + 테두리
export default function SocialButtons({ onSelect, verb = '시작하기' }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Button
        fullWidth
        size="large"
        startIcon={<KakaoIcon />}
        onClick={() => onSelect('카카오')}
        sx={{ bgcolor: '#FEE500', color: '#191919', borderRadius: '12px', '&:hover': { bgcolor: '#F5DC00' } }}
      >
        카카오로 {verb}
      </Button>
      <Button fullWidth size="large" variant="outlined" startIcon={<GoogleIcon />} onClick={() => onSelect('Google')} sx={{ borderRadius: '12px' }}>
        Google로 계속하기
      </Button>
    </Box>
  )
}
