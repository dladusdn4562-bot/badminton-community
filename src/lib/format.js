const pad = (n) => String(n).padStart(2, '0')
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function relativeTime(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000
  if (diff < 60) return '방금 전'
  if (diff < 3600) return `${Math.floor(diff / 60)}분 전`
  if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}일 전`
  return formatDate(iso)
}

export function formatDate(iso) {
  const d = new Date(iso)
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`
}

export function formatMonth(iso) {
  const d = new Date(iso)
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}`
}

export function formatSchedule(iso) {
  const d = new Date(iso)
  return `${d.getMonth() + 1}/${d.getDate()}(${WEEKDAYS[d.getDay()]}) ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function dateParts(iso) {
  const d = new Date(iso)
  return { month: `${d.getMonth() + 1}월`, day: d.getDate(), weekday: WEEKDAYS[d.getDay()] }
}

export function compactNumber(n) {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}만`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}천`
  return String(n)
}

// 24시간 안에 올라온 글인지 (NEW 배지)
export const isNew = (iso) => Date.now() - new Date(iso).getTime() < 24 * 60 * 60 * 1000
