import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Link from '@mui/material/Link'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AuthLayout from '../components/AuthLayout.jsx'
import SocialButtons from '../components/SocialButtons.jsx'
import OrDivider from '../components/OrDivider.jsx'
import { mockLogin } from '../hooks/useMockSession.js'
import { showToast } from '../hooks/useToast.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [keep, setKeep] = useState(false)
  const [errors, setErrors] = useState({})

  // 디자인 초안: 실제 인증 없이 미리보기 회원(드롭샷)으로 전환하고 돌아갈 화면으로 이동
  const enter = (method) => {
    mockLogin()
    showToast(`${method} 로그인 화면 미리보기예요. 회원 상태로 전환했어요.`)
    navigate(from, { replace: true })
  }

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!EMAIL.test(email)) next.email = '이메일 형식을 확인해 주세요.'
    if (password.length < 8) next.password = '비밀번호는 8자 이상이에요.'
    setErrors(next)
    if (Object.keys(next).length === 0) enter('이메일')
  }

  return (
    <AuthLayout eyebrow="WELCOME BACK" title="셔틀톡에 로그인" description="함께 칠 사람을 찾고, 이야기를 나눠 보세요.">
      <SocialButtons onSelect={enter} />
      <OrDivider />
      <Box component="form" noValidate onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="이메일"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={Boolean(errors.email)}
          helperText={errors.email}
          fullWidth
        />
        <TextField
          label="비밀번호"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={Boolean(errors.password)}
          helperText={errors.password}
          fullWidth
        />
        <Box>
          <FormControlLabel
            control={<Checkbox checked={keep} onChange={(e) => setKeep(e.target.checked)} size="small" />}
            label={<Typography variant="body2">로그인 상태 유지</Typography>}
          />
          {/* 밀크T: 개인 기기에서만 쓰라는 안내 */}
          <Typography variant="caption" color="text.secondary" component="p" sx={{ ml: 4, mt: -0.5 }}>
            개인 기기에서만 사용해 주세요.
          </Typography>
        </Box>
        <Button type="submit" variant="contained" size="large" fullWidth sx={{ borderRadius: '12px' }}>
          로그인
        </Button>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
        <Link component={RouterLink} to="/signup" state={{ from }} underline="hover" variant="body2" sx={{ fontWeight: 700 }}>
          회원가입
        </Link>
        <Link
          href="#"
          underline="hover"
          variant="body2"
          color="text.secondary"
          onClick={(e) => {
            e.preventDefault()
            showToast('비밀번호 재설정 메일 화면은 다음 단계에서 만들어요. (디자인 초안)')
          }}
        >
          비밀번호 찾기
        </Link>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mt: 1.5 }}>
        {['이용약관', '개인정보처리방침'].map((label) => (
          <Link key={label} href="#" onClick={(e) => e.preventDefault()} underline="hover" variant="caption" color="text.secondary">
            {label}
          </Link>
        ))}
      </Box>
    </AuthLayout>
  )
}
