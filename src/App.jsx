import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Toast from './components/Toast.jsx'
import LoginPromptDialog from './components/LoginPromptDialog.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import BoardPage from './pages/BoardPage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import PostEditorPage from './pages/PostEditorPage.jsx'
import UserProfilePage from './pages/UserProfilePage.jsx'
import MyPage from './pages/MyPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// 기획서 4장 정보 구조
export default function App() {
  const { pathname } = useLocation()

  // 화면이 바뀌면 맨 위로
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box component="main" sx={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/board" element={<BoardPage />} />
          <Route path="/posts/new" element={<RequireAuth><PostEditorPage /></RequireAuth>} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/posts/:id/edit" element={<RequireAuth><PostEditorPage /></RequireAuth>} />
          <Route path="/users/:nickname" element={<UserProfilePage />} />
          <Route path="/me" element={<RequireAuth><MyPage /></RequireAuth>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Box>
      <Footer />
      <Toast />
      <LoginPromptDialog />
    </Box>
  )
}
