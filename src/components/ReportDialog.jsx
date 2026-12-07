import { useState } from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import Typography from '@mui/material/Typography'
import { REPORT_REASONS } from '../data/categories.js'
import { showToast } from '../hooks/useToast.js'

export default function ReportDialog({ open, target = '게시글', onClose }) {
  const [reason, setReason] = useState(REPORT_REASONS[0])

  const submit = () => {
    onClose()
    showToast('신고가 접수되었어요. (디자인 초안이라 실제로 저장되지 않아요)')
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 800 }}>{target} 신고</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          신고 사유를 골라 주세요. 신고가 3회 쌓이면 자동으로 숨겨져요.
        </Typography>
        <RadioGroup value={reason} onChange={(e) => setReason(e.target.value)} aria-label="신고 사유">
          {REPORT_REASONS.map((r) => (
            <FormControlLabel key={r} value={r} control={<Radio />} label={r} />
          ))}
        </RadioGroup>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} variant="outlined">
          취소
        </Button>
        <Button onClick={submit} variant="contained" color="error">
          신고하기
        </Button>
      </DialogActions>
    </Dialog>
  )
}
