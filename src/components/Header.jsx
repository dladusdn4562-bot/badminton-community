import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import FormControlLabel from '@mui/material/FormControlLabel'
import IconButton from '@mui/material/IconButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Switch from '@mui/material/Switch'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded'
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import UserAvatar from './UserAvatar.jsx'
import Logo from './Logo.jsx'
import { NAV_ITEMS } from '../data/categories.js'
import useMockSession from '../hooks/useMockSession.js'
import { showToast } from '../hooks/useToast.js'

// 현재 주소와 메뉴 주소(경로 + category 쿼리)가 같으면 활성
const isActive = (location, to) => {
  const [path, query = ''] = to.split('?')
  const current = new URLSearchParams(location.search).get('category') ?? ''
  const target = new URLSearchParams(query).get('category') ?? ''
  return location.pathname === path && current === target
}

// 디자인 초안 미리보기: 게스트 ↔ 회원 상태 전환
function PreviewSwitch() {
  const { isLoggedIn, login, logout } = useMockSession()
  return (
    <Tooltip title="디자인 초안용: 게스트와 회원 화면을 바꿔 볼 수 있어요">
      <FormControlLabel
        control={<Switch size="small" checked={isLoggedIn} onChange={(e) => (e.target.checked ? login() : logout())} />}
        label={isLoggedIn ? '회원 보기' : '게스트 보기'}
        sx={{ mr: 0, '& .MuiFormControlLabel-label': { fontSize: '0.75rem', fontWeight: 700, color: 'text.secondary' } }}
      />
    </Tooltip>
  )
}

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useMockSession()
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const closeMenu = () => setMenuAnchor(null)
  const go = (to) => {
    closeMenu()
    setDrawerOpen(false)
    navigate(to)
  }
  const handleLogout = () => {
    closeMenu()
    logout()
    showToast('로그아웃했어요.')
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{ bgcolor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', borderBottom: 1, borderColor: 'divider' }}
    >
      <Toolbar sx={(theme) => ({ maxWidth: theme.layout.maxWidth, width: '100%', mx: 'auto', minHeight: `${theme.layout.headerHeight}px !important`, gap: 1 })}>
        <IconButton onClick={() => setDrawerOpen(true)} aria-label="메뉴 열기" sx={{ display: { md: 'none' }, ml: -1 }}>
          <MenuRoundedIcon />
        </IconButton>
        <Logo />

        <Box component="nav" aria-label="주요 메뉴" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, ml: 4 }}>
          {NAV_ITEMS.map((item) => {
            const active = isActive(location, item.to)
            return (
              <ButtonBase
                key={item.to}
                component={RouterLink}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                sx={(theme) => ({
                  px: 1.5,
                  height: 38,
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: '0.9375rem',
                  color: active ? 'primary.main' : 'text.secondary',
                  bgcolor: active ? 'blue.100' : 'transparent',
                  transition: theme.motion.hover,
                  '&:hover': { color: 'text.primary', bgcolor: active ? 'blue.100' : 'grey.100' },
                  '&.Mui-focusVisible': { outline: `2px solid ${theme.palette.primary.main}` },
                })}
              >
                {item.label}
              </ButtonBase>
            )
          })}
        </Box>

        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <PreviewSwitch />
        </Box>
        <IconButton aria-label="검색" onClick={() => navigate('/board', { state: { focusSearch: true } })}>
          <SearchRoundedIcon />
        </IconButton>

        {user ? (
          <>
            <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} aria-label="프로필 메뉴" aria-haspopup="menu" sx={{ p: 0.5 }}>
              <UserAvatar user={user} size={34} />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={closeMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{ paper: { sx: { mt: 1, minWidth: 200 } } }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="subtitle2">{user.nickname}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {user.grade} · {user.region}
                </Typography>
              </Box>
              <Divider />
              <MenuItem onClick={() => go(`/users/${encodeURIComponent(user.nickname)}`)}>
                <ListItemIcon><PersonOutlineRoundedIcon fontSize="small" /></ListItemIcon>
                내 프로필
              </MenuItem>
              <MenuItem onClick={() => go('/me?tab=saved')}>
                <ListItemIcon><BookmarkBorderRoundedIcon fontSize="small" /></ListItemIcon>
                저장한 글
              </MenuItem>
              <MenuItem onClick={() => go('/me')}>
                <ListItemIcon><DashboardOutlinedIcon fontSize="small" /></ListItemIcon>
                마이페이지
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout}>
                <ListItemIcon><LogoutRoundedIcon fontSize="small" /></ListItemIcon>
                로그아웃
              </MenuItem>
            </Menu>
          </>
        ) : (
          <Button component={RouterLink} to="/login" state={{ from: location.pathname + location.search }} variant="contained" size="small">
            로그인
          </Button>
        )}
      </Toolbar>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} slotProps={{ paper: { sx: { width: 280, p: 2 } } }}>
        <Box sx={{ mb: 2 }}>
          <Logo />
        </Box>
        <Box component="nav" aria-label="모바일 메뉴" sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {[{ label: '홈', to: '/' }, ...NAV_ITEMS].map((item) => (
            <ButtonBase
              key={item.to}
              onClick={() => go(item.to)}
              sx={{ justifyContent: 'flex-start', px: 1.5, height: 46, borderRadius: '10px', fontWeight: 700, '&:hover': { bgcolor: 'grey.100' } }}
            >
              {item.label}
            </ButtonBase>
          ))}
        </Box>
        <Divider sx={{ my: 2 }} />
        <PreviewSwitch />
      </Drawer>
    </AppBar>
  )
}
