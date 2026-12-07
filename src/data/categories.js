// 기획서 3.3 게시판 종류
export const CATEGORIES = [
  { id: 'free', label: '자유게시판', short: '자유' },
  { id: 'club', label: '클럽 홍보·모집', short: '클럽', recruit: true },
  { id: 'guest', label: '게스트·파트너 모집', short: '모집', recruit: true },
  { id: 'event', label: '대회·일정', short: '대회' },
  { id: 'review', label: '장비 리뷰', short: '리뷰' },
  { id: 'tip', label: '레슨·팁', short: '팁' },
]

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id)

export const GRADES = ['초심', 'D조', 'C조', 'B조', 'A조', '자강']

export const REGIONS = [
  '서울 송파구',
  '서울 강남구',
  '서울 마포구',
  '서울 노원구',
  '경기 성남시',
  '경기 수원시',
  '경기 고양시',
  '인천 연수구',
  '부산 해운대구',
  '대전 유성구',
]

export const REPORT_REASONS = ['스팸·홍보', '욕설·비방', '기타']

export const NAV_ITEMS = [
  { label: '게시판', to: '/board' },
  { label: '모집', to: '/board?category=guest' },
  { label: '대회·일정', to: '/board?category=event' },
  { label: '장비 리뷰', to: '/board?category=review' },
]
