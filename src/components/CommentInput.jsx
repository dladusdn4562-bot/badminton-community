import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'

const MAX = 500

// 댓글 입력 (1~500자). mention이 있으면 "@닉네임"을 앞에 표시한다
export default function CommentInput({ initialValue = '', mention, placeholder = '댓글을 입력하세요', submitLabel = '등록', onSubmit, onCancel, autoFocus }) {
  const [value, setValue] = useState(initialValue)
  const trimmed = value.trim()

  const submit = (e) => {
    e.preventDefault()
    if (!trimmed) return
    onSubmit(trimmed)
    setValue('')
  }

  return (
    <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <TextField
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, MAX))}
        placeholder={mention ? `@${mention} 님에게 답글 남기기` : placeholder}
        multiline
        minRows={2}
        autoFocus={autoFocus}
        fullWidth
        slotProps={{ htmlInput: { 'aria-label': mention ? `${mention} 님에게 답글` : '댓글 입력' } }}
        helperText={`${value.length}/${MAX}`}
        sx={{ '& .MuiFormHelperText-root': { textAlign: 'right', mr: 0 } }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: -0.5 }}>
        {onCancel && (
          <Button size="small" variant="outlined" onClick={onCancel}>
            취소
          </Button>
        )}
        <Button size="small" type="submit" variant="contained" disabled={!trimmed}>
          {submitLabel}
        </Button>
      </Box>
    </Box>
  )
}
