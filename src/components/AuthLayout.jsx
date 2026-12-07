import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

// 옅은 틴트 배경 위 가운데 카드 하나 (밀크T·콕뭉치)
export default function AuthLayout({ eyebrow, title, description, children, width = 440 }) {
  return (
    <Box sx={{ bgcolor: 'background.soft', minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', px: 2, py: { xs: 4, md: 8 } }}>
      <Paper elevation={0} sx={{ width: '100%', maxWidth: width, p: { xs: 3, sm: 4.5 }, borderRadius: '18px', border: 1, borderColor: 'divider', boxShadow: 2 }}>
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
      </Paper>
    </Box>
  )
}
