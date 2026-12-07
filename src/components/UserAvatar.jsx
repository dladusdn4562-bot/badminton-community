import Avatar from '@mui/material/Avatar'

// 이미지가 없는 초안이라 닉네임 첫 글자와 회원별 색으로 아바타를 그린다
export default function UserAvatar({ user, size = 32, sx }) {
  return (
    <Avatar
      alt={user ? `${user.nickname} 프로필 이미지` : '탈퇴한 회원'}
      sx={{ width: size, height: size, fontSize: size * 0.42, fontWeight: 700, bgcolor: user?.color ?? 'grey.400', ...sx }}
    >
      {user ? user.nickname.slice(0, 1) : '?'}
    </Avatar>
  )
}
