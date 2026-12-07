// 목업 회원 (DB 대신 사용). id 'u1'이 미리보기용 로그인 사용자다.
export const USERS = [
  { id: 'u1', nickname: '드롭샷', region: '서울 송파구', grade: 'C조', club: '셔틀온 송파', bio: '주말 아침 복식 좋아해요. 드롭 연습 중!', joinedAt: '2026-03-14T09:00:00+09:00', color: '#0B50CC', comments: 130 },
  { id: 'u2', nickname: '셔틀러', region: '서울 송파구', grade: 'D조', club: '', bio: '구력 2년차, 게스트 자주 다녀요.', joinedAt: '2026-05-02T09:00:00+09:00', color: '#1F9D55', comments: 48 },
  { id: 'u3', nickname: '스매시킹', region: '경기 성남시', grade: 'A조', club: '분당 스매시', bio: '레슨 10년차 코치입니다. 질문 환영해요.', joinedAt: '2025-11-20T09:00:00+09:00', color: '#071E3D', comments: 312 },
  { id: 'u4', nickname: '헤어핀요정', region: '서울 마포구', grade: '초심', club: '', bio: '배드민턴 입문 6개월! 같이 성장해요.', joinedAt: '2026-08-11T09:00:00+09:00', color: '#E5484D', comments: 21 },
  { id: 'u5', nickname: '클리어장인', region: '경기 수원시', grade: 'B조', club: '수원 블루윙', bio: '클럽 운영진입니다. 신입 회원 모집 중!', joinedAt: '2026-01-07T09:00:00+09:00', color: '#8B5CF6', comments: 95 },
  { id: 'u6', nickname: '라켓수집가', region: '서울 강남구', grade: 'C조', club: '강남 셔틀스', bio: '라켓·스트링 리뷰 씁니다.', joinedAt: '2026-02-19T09:00:00+09:00', color: '#F59E0B', comments: 77 },
  { id: 'u7', nickname: '푸시앤넷', region: '인천 연수구', grade: 'D조', club: '송도 콕콕', bio: '', joinedAt: '2026-09-30T09:00:00+09:00', color: '#0EA5E9', comments: 12 },
  { id: 'u8', nickname: '대회알림봇', region: '대전 유성구', grade: '자강', club: '', bio: '전국 대회·생활체육 일정을 정리해 올려요.', joinedAt: '2025-12-01T09:00:00+09:00', color: '#3B5300', comments: 5 },
]

export const ME_ID = 'u1'

export const getUser = (id) => USERS.find((u) => u.id === id)
export const getUserByNickname = (nickname) => USERS.find((u) => u.nickname === nickname)
