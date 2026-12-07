import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'

// 글 상세 사진: 1장이면 크게, 여러 장이면 2열 격자. 누르면 크게 보기
export default function PostGallery({ images }) {
  const [openIndex, setOpenIndex] = useState(null)
  if (!images?.length) return null
  const single = images.length === 1
  const current = openIndex === null ? null : images[openIndex]
  // 같은 작가의 사진이 여러 장이면 출처에 한 번만 표기
  const authors = images.filter((img, i) => images.findIndex((x) => x.author === img.author) === i)

  return (
    <Box sx={{ mt: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: single ? '1fr' : 'repeat(2, 1fr)', gap: 1 }}>
        {images.map((img, i) => (
          <ButtonBase
            key={img.src}
            onClick={() => setOpenIndex(i)}
            aria-label={`사진 ${i + 1} 크게 보기`}
            sx={(theme) => ({
              display: 'block',
              borderRadius: '16px',
              overflow: 'hidden',
              bgcolor: 'grey.100',
              '& img': { transition: theme.motion.hover },
              '&:hover img': { transform: 'scale(1.03)' },
              '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
            })}
          >
            <Box
              component="img"
              src={img.src}
              alt={img.alt}
              loading="lazy"
              sx={{ width: '100%', height: single ? { xs: 240, sm: 400 } : { xs: 160, sm: 260 }, objectFit: 'cover', display: 'block' }}
            />
          </ButtonBase>
        ))}
      </Box>
      <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
        Photo by{' '}
        {authors.map((img, i) => (
          <span key={img.author}>
            {i > 0 && ', '}
            <Link href={img.authorUrl} target="_blank" rel="noopener noreferrer" color="inherit">
              {img.author}
            </Link>
          </span>
        ))}{' '}
        on{' '}
        <Link href="https://unsplash.com/?utm_source=shuttletalk&utm_medium=referral" target="_blank" rel="noopener noreferrer" color="inherit">
          Unsplash
        </Link>
      </Typography>

      <Dialog open={Boolean(current)} onClose={() => setOpenIndex(null)} maxWidth="lg" slotProps={{ paper: { sx: { bgcolor: 'navy', borderRadius: '18px' } } }}>
        {current && (
          <Box sx={{ position: 'relative' }}>
            <Box component="img" src={current.src} alt={current.alt} sx={{ display: 'block', maxWidth: '100%', maxHeight: '85vh', mx: 'auto' }} />
            <IconButton
              onClick={() => setOpenIndex(null)}
              aria-label="닫기"
              sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(7,30,61,0.7)', color: '#FFFFFF', '&:hover': { bgcolor: 'navy' } }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Box>
        )}
      </Dialog>
    </Box>
  )
}
