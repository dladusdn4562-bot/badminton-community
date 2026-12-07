import Box from '@mui/material/Box'

export default function GradeBadge({ grade }) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        px: 0.75,
        height: 20,
        borderRadius: '6px',
        bgcolor: 'blue.100',
        color: 'primary.main',
        fontSize: '0.6875rem',
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      {grade}
    </Box>
  )
}
