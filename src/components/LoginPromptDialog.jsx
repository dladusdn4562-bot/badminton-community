import { useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import LockOpenRoundedIcon from '@mui/icons-material/LockOpenRounded'
import { closeLoginPrompt, useLoginPrompt } from '../hooks/useMockSession.js'

// 게스트가 좋아요·저장·댓글을 누르면 열리고, 로그인 후 같은 글로 돌아온다
export default function LoginPromptDialog() {
  const { open, message } = useLoginPrompt()
  const navigate = useNavigate()
  const location = useLocation()

  const goLogin = () => {
    closeLoginPrompt()
    navigate('/login', { state: { from: location.pathname + location.search } })
  }

  return (
    <Dialog open={open} onClose={closeLoginPrompt} maxWidth="xs" fullWidth>
      <Box sx={{ p: 3.5, textAlign: 'center' }}>
        <Box sx={{ width: 56, height: 56, mx: 'auto', mb: 2, borderRadius: '50%', bgcolor: 'blue.100', color: 'primary.main', display: 'grid', placeItems: 'center' }}>
          <LockOpenRoundedIcon />
        </Box>
        <Typography variant="h3" component="h2">
          로그인이 필요해요
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {message}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
          <Button fullWidth variant="outlined" onClick={closeLoginPrompt}>
            취소
          </Button>
          <Button fullWidth variant="contained" onClick={goLogin}>
            로그인
          </Button>
        </Box>
      </Box>
    </Dialog>
  )
}
