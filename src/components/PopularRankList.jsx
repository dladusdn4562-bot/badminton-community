import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import NewBadge from './NewBadge.jsx'
import { getCategory } from '../data/categories.js'
import { formatDate, isNew } from '../lib/format.js'

// 간결한 텍스트 목록: 순위 · 제목 · NEW · 날짜 · 오른쪽 끝 카테고리 (레퍼런스2)
export default function PopularRankList({ title, posts, startRank, moreTo }) {
  if (posts.length === 0) return null
  return (
    <Box sx={{ mt: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', pb: 1.5, borderBottom: 2, borderColor: 'text.primary' }}>
        <Typography variant="h3" component="h3">
          {title}
        </Typography>
        <Link component={RouterLink} to={moreTo} underline="hover" variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
          전체보기
        </Link>
      </Box>
      <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {posts.map((post, i) => (
          <Box component="li" key={post.id} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Box
              component={RouterLink}
              to={`/posts/${post.id}`}
              sx={(theme) => ({
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                py: 2,
                px: 0.5,
                textDecoration: 'none',
                color: 'inherit',
                transition: theme.motion.hover,
                '&:hover .rank-title': { color: 'primary.main' },
                '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: -2, borderRadius: 1 },
              })}
            >
              <Typography sx={{ width: 24, flexShrink: 0, fontWeight: 800, color: 'primary.main', fontVariantNumeric: 'tabular-nums' }}>{startRank + i}</Typography>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography className="rank-title" variant="subtitle1" noWrap sx={{ fontWeight: 600, transition: 'color 200ms', minWidth: 0 }}>
                    {post.title}
                  </Typography>
                  {isNew(post.createdAt) && <NewBadge />}
                </Box>
                <Typography variant="caption" color="text.disabled" sx={{ fontWeight: 600 }}>
                  {formatDate(post.createdAt)}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0, display: { xs: 'none', sm: 'block' } }}>
                {getCategory(post.category)?.label}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
