import Container from '@mui/material/Container'

// 페이지 공통 폭과 여백. narrow면 본문 폭(760px)
export default function PageContainer({ narrow, children, sx }) {
  return (
    <Container sx={(theme) => ({ maxWidth: `${narrow ? theme.layout.contentWidth : theme.layout.maxWidth}px !important`, py: { xs: 3, md: 5 }, ...sx })}>
      {children}
    </Container>
  )
}
