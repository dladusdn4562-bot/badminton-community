import { createTheme } from '@mui/material/styles'

// 디자인 토큰: references/badminton-community/planning.md 7장 (Sporty & Clean)
// Primary 딥 블루·소프트 틴트·네이비·보더: 콕뭉치 / 서브 표면·Pill 버튼·순환 키워드: 토스 플레이스
// 텍스트·Pretendard·2줄 굵은 제목·영문 아이브로: 메디랩
// 모집 배지 라임, 좋아요 레드 하트: 사용자 결정 (레퍼런스에 근거 없음)
const fontFamily =
  '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Malgun Gothic", sans-serif'

const blue = {
  50: '#F5F9FF',
  100: '#E8F0FF',
  200: '#C7D9FF',
  300: '#8FB2F5',
  400: '#3D78E6',
  500: '#0B50CC',
  600: '#0942A8',
  700: '#073585',
}

const navy = '#071E3D'
const ink = '#1A1A1C'
const sub = '#65758B'
const line = '#E2EBF0'
const motion = 'cubic-bezier(0.4, 0, 0.2, 1)'

const gray = {
  50: '#F9FAFB',
  100: '#F2F4F6',
  200: '#E5E8EB',
  300: '#D1D6DB',
  400: '#B0B8C1',
  500: '#8B95A1',
  600: '#65758B',
  700: '#4E5968',
  800: '#333D4B',
  900: '#191F28',
}

// 모집 상태 강조색 (라임)
const lime = { main: '#B5E61D', soft: '#EEFBC6', text: '#3B5300' }

// 좋아요 강조색 (레드 하트)
const heart = { main: '#F04452', soft: '#FFEDEF' }

const theme = createTheme({
  palette: {
    primary: { main: blue[500], light: blue[400], dark: blue[600], contrastText: '#FFFFFF' },
    secondary: { main: navy, contrastText: '#FFFFFF' },
    error: { main: '#E5484D' },
    success: { main: '#1F9D55' },
    blue,
    navy,
    lime,
    heart,
    grey: gray,
    background: { default: '#FFFFFF', paper: '#FFFFFF', soft: blue[50], muted: gray[100] },
    text: { primary: ink, secondary: sub, disabled: gray[400] },
    divider: line,
    action: { hover: gray[100], selected: blue[100] },
  },
  typography: {
    fontFamily,
    h1: { fontSize: 'clamp(1.875rem, 4.6vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.25 },
    h2: { fontSize: 'clamp(1.375rem, 2.6vw, 1.75rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3 },
    h3: { fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.4 },
    h4: { fontSize: '1.0625rem', fontWeight: 700, lineHeight: 1.45 },
    subtitle1: { fontSize: '1rem', fontWeight: 700, lineHeight: 1.5 },
    subtitle2: { fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.5 },
    body1: { fontSize: '0.9375rem', lineHeight: 1.65 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
    overline: { fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 700, letterSpacing: 0 },
  },
  shape: { borderRadius: 8 },
  // 모서리 단계: 버튼 pill, 칩 10, 카드 16~18, 입력 8, 팝오버 12
  radius: { pill: 999, chip: 10, card: 16, cardLg: 18, input: 8, popover: 12 },
  shadows: [
    'none',
    '0 1px 2px rgba(7, 30, 61, 0.06)',
    '0 4px 16px rgba(7, 30, 61, 0.08)',
    '0 8px 24px rgba(7, 30, 61, 0.10)',
    ...Array(21).fill('0 16px 40px rgba(7, 30, 61, 0.14)'),
  ],
  transitions: { easing: { easeInOut: motion } },
  motion: {
    hover: `all 250ms ${motion}`,
  },
  layout: { maxWidth: 1120, contentWidth: 760, headerHeight: 64 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 20,
          minHeight: 42,
          transition: `all 250ms ${motion}`,
        },
        sizeSmall: { minHeight: 34, paddingInline: 14 },
        sizeLarge: { minHeight: 52, paddingInline: 28, fontSize: '1rem' },
        containedPrimary: { '&:hover': { backgroundColor: blue[600] } },
        outlined: {
          borderColor: line,
          color: ink,
          '&:hover': { borderColor: gray[300], backgroundColor: gray[50] },
        },
      },
      variants: [
        {
          // 토스 플레이스의 틴트 보조 버튼
          props: { variant: 'tinted' },
          style: {
            backgroundColor: blue[100],
            color: blue[500],
            '&:hover': { backgroundColor: blue[200] },
          },
        },
      ],
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 10, fontWeight: 600 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: '#FFFFFF',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: line },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: gray[300] },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: { borderColor: line },
        rounded: { borderRadius: 16 },
      },
    },
    MuiPopover: {
      styleOverrides: { paper: { borderRadius: 12 } },
    },
    MuiMenu: {
      styleOverrides: { paper: { borderRadius: 12, border: `1px solid ${line}` } },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 18 } },
    },
    MuiTab: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 700, fontSize: '0.9375rem', minHeight: 48 },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: navy, fontSize: '0.75rem', borderRadius: 8 },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: { backgroundColor: navy, borderRadius: 12, fontWeight: 500 },
      },
    },
  },
})

export default theme
