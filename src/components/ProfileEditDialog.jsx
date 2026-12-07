import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined'
import UserAvatar from './UserAvatar.jsx'
import { GRADES, REGIONS } from '../data/categories.js'
import { showToast } from '../hooks/useToast.js'

// 프로필 수정 (아바타·닉네임·지역·급수·클럽·소개). 디자인 초안이라 저장하지 않는다
export default function ProfileEditDialog({ open, user, onClose }) {
  const [form, setForm] = useState({ nickname: user.nickname, region: user.region, grade: user.grade, club: user.club, bio: user.bio })
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: key === 'bio' ? e.target.value.slice(0, 100) : e.target.value }))

  const save = () => {
    onClose()
    showToast('프로필을 저장했어요. (디자인 초안이라 실제로 바뀌지 않아요)')
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 800 }}>프로필 수정</DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: '8px !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <UserAvatar user={user} size={64} />
          <Button component="label" variant="outlined" size="small" startIcon={<PhotoCameraOutlinedIcon />}>
            사진 바꾸기
            <input type="file" accept="image/*" hidden onChange={() => showToast('디자인 초안이라 사진은 바뀌지 않아요.')} />
          </Button>
        </Box>
        <TextField label="닉네임" value={form.nickname} onChange={set('nickname')} fullWidth />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField select label="지역" value={form.region} onChange={set('region')} fullWidth>
            {REGIONS.map((r) => (
              <MenuItem key={r} value={r}>
                {r}
              </MenuItem>
            ))}
          </TextField>
          <TextField select label="급수" value={form.grade} onChange={set('grade')} sx={{ minWidth: 120 }}>
            {GRADES.map((g) => (
              <MenuItem key={g} value={g}>
                {g}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <TextField label="클럽 (선택)" value={form.club} onChange={set('club')} fullWidth />
        <TextField label="한 줄 소개 (선택)" value={form.bio} onChange={set('bio')} multiline minRows={2} helperText={`${form.bio.length}/100`} fullWidth />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button variant="outlined" onClick={onClose}>
          취소
        </Button>
        <Button variant="contained" onClick={save}>
          저장
        </Button>
      </DialogActions>
    </Dialog>
  )
}
