import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// 영문 아이브로 + 굵은 제목 (메디랩·콕뭉치)
export default function SectionHeading({ eyebrow, title, action, id }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
      <Box>
        {eyebrow && (
          <Typography variant="overline" color="primary" component="p">
            {eyebrow}
          </Typography>
        )}
        <Typography id={id} variant="h2">
          {title}
        </Typography>
      </Box>
      {action}
    </Box>
  )
}
