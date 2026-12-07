import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { PHOTOS } from '../data/photos.js'

// 옅은 틴트 배경 위 가운데 카드 하나 (밀크T·콕뭉치)
// 데스크톱에서는 카드 왼쪽에 사진 패널을 붙이고, 모바일에서는 카드만 보여 준다
export default function AuthLayout({ eyebrow, title, description, children, width = 440, photo = PHOTOS.smashPortrait }) {
  return (
    <Box sx={{ bgcolor: 'background.soft', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', px: 2, py: { xs: 4, md: 8 } }}>
      <Paper
        elevation={0}
        sx={{ width: '100%', maxWidth: { xs: width, md: width + 400 }, display: 'flex', borderRadius: '18px', border: 1, borderColor: 'divider', boxShadow: 2, overflow: 'hidden' }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'relative', width: 400, flexShrink: 0 }}>
          <Box component="img" src={photo.src} alt={photo.alt} sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <Box
            sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,30,61,0) 45%, rgba(7,30,61,0.85) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 3.5, color: '#FFFFFF' }}
          >
            <Typography variant="overline" sx={{ color: 'lime.main' }}>
              SHUTTLE TALK
            </Typography>
            <Typography sx={{ fontSize: '1.375rem', fontWeight: 800, lineHeight: 1.35 }}>
              오늘도 함께
              <br />
              코트에서 만나요
            </Typography>
            <Typography variant="caption" sx={{ mt: 1.5, opacity: 0.7 }}>
              Photo by {photo.author} on Unsplash
            </Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, minWidth: 0, p: { xs: 3, sm: 4.5 } }}>
          <Typography variant="overline" color="primary" component="p">
            {eyebrow}
          </Typography>
          <Typography variant="h2" component="h1">
            {title}
          </Typography>
          {description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {description}
            </Typography>
          )}
          <Box sx={{ mt: 3.5 }}>{children}</Box>
        </Box>
      </Paper>
    </Box>
  )
}
