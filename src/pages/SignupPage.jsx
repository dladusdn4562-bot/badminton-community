import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AuthLayout from '../components/AuthLayout.jsx'
import SocialButtons from '../components/SocialButtons.jsx'
import OrDivider from '../components/OrDivider.jsx'
import { GRADES, REGIONS } from '../data/categories.js'
import { USERS } from '../data/users.js'
import { PHOTOS } from '../data/photos.js'
import { mockLogin } from '../hooks/useMockSession.js'
import { showToast } from '../hooks/useToast.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TERMS = [
  { key: 'service', label: '이용약관 동의', required: true },
  { key: 'privacy', label: '개인정보 수집·이용 동의', required: true },
  { key: 'marketing', label: '이벤트·대회 소식 받기', required: false },
]

// 이메일 가입 + 프로필 설정 + 약관 동의 (소셜 로그인 후 프로필 설정 화면도 같은 형태)
export default function SignupPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [social, setSocial] = useState(null)
  const [form, setForm] = useState({ email: '', password: '', confirm: '', nickname: '', region: '', grade: '', club: '', bio: '' })
  const [terms, setTerms] = useState({ service: false, privacy: false, marketing: false })
  const [errors, setErrors] = useState({})
  const allChecked = TERMS.every((t) => terms[t.key])

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: key === 'bio' ? e.target.value.slice(0, 100) : e.target.value }))
    setErrors((err) => ({ ...err, [key]: undefined }))
  }
  const field = (key) => ({ value: form[key], onChange: set(key), error: Boolean(errors[key]), helperText: errors[key], fullWidth: true })

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!social) {
      if (!EMAIL.test(form.email)) next.email = '이메일 형식을 확인해 주세요.'
      if (form.password.length < 8) next.password = '비밀번호는 8자 이상으로 입력해 주세요.'
      if (form.password !== form.confirm) next.confirm = '비밀번호가 서로 달라요.'
    }
    if (form.nickname.trim().length < 2 || form.nickname.trim().length > 12) next.nickname = '닉네임은 2~12자로 입력해 주세요.'
    else if (USERS.some((u) => u.nickname === form.nickname.trim())) next.nickname = '이미 사용 중인 닉네임이에요.'
    if (!form.region) next.region = '활동 지역을 골라 주세요.'
    if (!form.grade) next.grade = '급수를 골라 주세요.'
    if (!terms.service || !terms.privacy) next.terms = '필수 약관에 동의해 주세요.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    mockLogin()
    showToast('가입 화면 미리보기예요. 회원 상태로 전환했어요. (디자인 초안)')
    navigate(location.state?.from ?? '/', { replace: true })
  }

  return (
    <AuthLayout
      eyebrow={social ? 'PROFILE SETUP' : 'JOIN SHUTTLE TALK'}
      title={social ? '프로필을 설정해 주세요' : '셔틀톡 회원가입'}
      description={social ? `${social} 계정으로 연결했어요. 함께 칠 사람들이 볼 프로필을 만들어요.` : '급수와 지역을 알려 주면 맞는 모집 글을 찾기 쉬워요.'}
      width={520}
      photo={PHOTOS.doublesBlueCourt}
    >
      {!social && (
        <>
          <SocialButtons onSelect={setSocial} />
          <OrDivider />
        </>
      )}
      <Box component="form" noValidate onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {!social && (
          <>
            <TextField label="이메일" type="email" autoComplete="email" {...field('email')} />
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="비밀번호 (8자 이상)" type="password" autoComplete="new-password" {...field('password')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="비밀번호 확인" type="password" autoComplete="new-password" {...field('confirm')} />
              </Grid>
            </Grid>
            <Divider sx={{ my: 0.5 }} />
          </>
        )}

        <Typography variant="subtitle2">프로필</Typography>
        <TextField label="닉네임" placeholder="2~12자" {...field('nickname')} />
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 7 }}>
            <TextField select label="활동 지역" {...field('region')}>
              {REGIONS.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 5 }}>
            <TextField select label="급수" {...field('grade')}>
              {GRADES.map((g) => (
                <MenuItem key={g} value={g}>
                  {g}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <TextField label="클럽 (선택)" {...field('club')} />
        <TextField label="한 줄 소개 (선택)" multiline minRows={2} {...field('bio')} helperText={`${form.bio.length}/100`} />

        <Box sx={{ p: 2, borderRadius: '12px', bgcolor: 'background.soft' }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={allChecked}
                indeterminate={!allChecked && TERMS.some((t) => terms[t.key])}
                onChange={(e) => setTerms({ service: e.target.checked, privacy: e.target.checked, marketing: e.target.checked })}
              />
            }
            label={<Typography variant="subtitle2">전체 동의</Typography>}
          />
          <Divider sx={{ my: 1 }} />
          {TERMS.map((t) => (
            <FormControlLabel
              key={t.key}
              sx={{ display: 'flex' }}
              control={<Checkbox size="small" checked={terms[t.key]} onChange={(e) => setTerms((s) => ({ ...s, [t.key]: e.target.checked }))} />}
              label={
                <Typography variant="body2">
                  <Box component="span" sx={{ color: t.required ? 'primary.main' : 'text.secondary', fontWeight: 700, mr: 0.5 }}>
                    {t.required ? '(필수)' : '(선택)'}
                  </Box>
                  {t.label}
                </Typography>
              }
            />
          ))}
          {errors.terms && (
            <Typography variant="caption" color="error">
              {errors.terms}
            </Typography>
          )}
        </Box>

        <Button type="submit" variant="contained" size="large" fullWidth sx={{ borderRadius: '12px' }}>
          {social ? '시작하기' : '가입하기'}
        </Button>
      </Box>
    </AuthLayout>
  )
}
