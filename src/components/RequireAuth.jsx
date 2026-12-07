import { Navigate, useLocation } from 'react-router-dom'
import useMockSession from '../hooks/useMockSession.js'

// 로그인이 필요한 화면: 게스트면 돌아올 경로를 들고 로그인 화면으로 보낸다
export default function RequireAuth({ children }) {
  const { isLoggedIn } = useMockSession()
  const location = useLocation()
  if (!isLoggedIn) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  return children
}
