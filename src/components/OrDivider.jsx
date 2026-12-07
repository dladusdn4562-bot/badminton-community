import Divider from '@mui/material/Divider'

export default function OrDivider() {
  return (
    <Divider sx={{ my: 3, color: 'text.secondary', fontSize: '0.8125rem', '&::before, &::after': { borderColor: 'divider' } }}>
      또는
    </Divider>
  )
}
