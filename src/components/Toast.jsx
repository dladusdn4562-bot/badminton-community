import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Snackbar from '@mui/material/Snackbar'
import useToast, { hideToast } from '../hooks/useToast.js'

export default function Toast() {
  const { open, message, action, key } = useToast()
  return (
    <Snackbar
      key={key}
      open={open}
      onClose={(_, reason) => reason !== 'clickaway' && hideToast()}
      autoHideDuration={3000}
      message={message}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{ bottom: { xs: 88, md: 24 } }}
      action={
        action && (
          <Button component={RouterLink} to={action.to} onClick={hideToast} size="small" sx={{ color: 'lime.main', minHeight: 30 }}>
            {action.label}
          </Button>
        )
      }
    />
  )
}
