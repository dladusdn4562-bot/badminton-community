import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Rating from '@mui/material/Rating'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import PageContainer from '../components/PageContainer.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { CATEGORIES, GRADES, REGIONS, getCategory } from '../data/categories.js'
import { getPost } from '../data/posts.js'
import useMockSession from '../hooks/useMockSession.js'
import { showToast } from '../hooks/useToast.js'

const MAX_IMAGES = 5

// datetime-local 입력값 형식 (YYYY-MM-DDTHH:mm)
const toLocalInput = (iso) => (iso ? iso.slice(0, 16) : '')

const fromPost = (post) => ({
  category: post?.category ?? '',
  title: post?.title ?? '',
  content: post?.content ?? '',
  region: post?.region ?? '',
  date: toLocalInput(post?.recruit?.date),
  place: post?.recruit?.place ?? '',
  level: post?.recruit?.level ?? '',
  people: post?.recruit?.people ?? '',
  status: post?.recruit?.status ?? 'open',
  start: post?.event?.start.slice(0, 10) ?? '',
  end: post?.event?.end.slice(0, 10) ?? '',
  product: post?.review?.product ?? '',
  rating: post?.review?.rating ?? 0,
})

// 기획서 5.4 검증: 제목 2~60자, 내용 10자 이상, 모집 글 필수 항목
function validate(form) {
  const errors = {}
  const cat = getCategory(form.category)
  if (!form.category) errors.category = '게시판을 골라 주세요.'
  if (form.title.trim().length < 2 || form.title.trim().length > 60) errors.title = '제목은 2~60자로 입력해 주세요.'
  if (form.content.trim().length < 10) errors.content = '내용은 10자 이상 입력해 주세요.'
  if (cat?.recruit) {
    if (!form.date) errors.date = '일시를 입력해 주세요.'
    if (!form.place.trim()) errors.place = '장소를 입력해 주세요.'
    if (!form.level) errors.level = '급수를 입력해 주세요.'
    if (!form.people || Number(form.people) < 1) errors.people = '인원을 입력해 주세요.'
  }
  if (form.category === 'event') {
    if (!form.start) errors.start = '시작일을 입력해 주세요.'
    if (form.end && form.start && form.end < form.start) errors.end = '종료일이 시작일보다 빨라요.'
  }
  if (form.category === 'review') {
    if (!form.product.trim()) errors.product = '제품 이름을 입력해 주세요.'
    if (!form.rating) errors.rating = '평점을 골라 주세요.'
  }
  return errors
}

export default function PostEditorPage() {
  const { id } = useParams()
  const post = id ? getPost(id) : null
  const { user } = useMockSession()

  if (id && !post) {
    return (
      <PageContainer narrow>
        <EmptyState title="삭제되었거나 찾을 수 없는 글입니다." />
      </PageContainer>
    )
  }
  if (post && post.authorId !== user?.id) {
    return (
      <PageContainer narrow>
        <EmptyState title="내가 쓴 글만 수정할 수 있어요." description="미리보기 사용자(드롭샷)가 쓴 글에서 수정을 눌러 보세요." />
      </PageContainer>
    )
  }
  return <PostEditor key={id ?? 'new'} post={post} />
}

function PostEditor({ post }) {
  const navigate = useNavigate()
  const isEdit = Boolean(post)
  const [form, setForm] = useState(() => fromPost(post))
  const [initial] = useState(form)
  const [errors, setErrors] = useState({})
  const [images, setImages] = useState([])
  const [leaveOpen, setLeaveOpen] = useState(false)
  const category = getCategory(form.category)
  const dirty = JSON.stringify(form) !== JSON.stringify(initial) || images.length > 0

  // 저장하지 않은 내용이 있으면 새로고침·창 닫기 때 경고
  useEffect(() => {
    if (!dirty) return undefined
    const handler = (e) => e.preventDefault()
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [dirty])

  // 화면을 떠날 때 남아 있는 미리보기 URL 정리
  const imagesRef = useRef(images)
  useEffect(() => {
    imagesRef.current = images
  }, [images])
  useEffect(() => () => imagesRef.current.forEach((img) => URL.revokeObjectURL(img.url)), [])

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const addImages = (e) => {
    const files = Array.from(e.target.files ?? [])
    const room = MAX_IMAGES - images.length
    if (files.length > room) showToast(`사진은 최대 ${MAX_IMAGES}장까지 올릴 수 있어요.`)
    setImages((list) => [...list, ...files.slice(0, room).map((file) => ({ name: file.name, url: URL.createObjectURL(file) }))])
    e.target.value = ''
  }

  const submit = (e) => {
    e.preventDefault()
    const next = validate(form)
    setErrors(next)
    if (Object.keys(next).length > 0) {
      showToast('입력하지 않은 항목이 있어요.')
      return
    }
    showToast(`${isEdit ? '글을 수정했어요' : '글을 등록했어요'}. (디자인 초안이라 실제로 저장되지 않아요)`)
    navigate(isEdit ? `/posts/${post.id}` : '/board')
  }

  const cancel = () => (dirty ? setLeaveOpen(true) : navigate(-1))

  const field = (key, props) => ({
    value: form[key],
    onChange: set(key),
    error: Boolean(errors[key]),
    helperText: errors[key] ?? props?.helperText,
    fullWidth: true,
  })

  return (
    <PageContainer narrow>
      <Typography variant="overline" color="primary" component="p">
        {isEdit ? 'EDIT POST' : 'NEW POST'}
      </Typography>
      <Typography variant="h2" component="h1" sx={{ mb: 3 }}>
        {isEdit ? '글 수정' : '글쓰기'}
      </Typography>

      <Box component="form" noValidate onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 7 }}>
            <TextField select label="게시판" {...field('category')}>
              {CATEGORIES.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 5 }}>
            <TextField select label="지역 (선택)" {...field('region')}>
              <MenuItem value="">선택 안 함</MenuItem>
              {REGIONS.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>

        {/* 게시판에 따라 추가 입력 항목 */}
        {category?.recruit && (
          <Paper variant="outlined" sx={{ p: 2.5, bgcolor: 'background.soft', borderColor: 'blue.100' }}>
            <Typography variant="subtitle2" sx={{ mb: 2 }}>
              모집 정보
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField type="datetime-local" label="일시" {...field('date')} slotProps={{ inputLabel: { shrink: true } }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField label="장소" placeholder="예: 송파 올림픽 체육관" {...field('place')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField select label="급수" {...field('level')}>
                  {['전체', ...GRADES].map((g) => (
                    <MenuItem key={g} value={g}>
                      {g}
                    </MenuItem>
                  ))}
                  {form.level && !['전체', ...GRADES].includes(form.level) && <MenuItem value={form.level}>{form.level}</MenuItem>}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField type="number" label="인원" {...field('people')} slotProps={{ htmlInput: { min: 1, max: 50 } }} />
              </Grid>
              {isEdit && (
                <Grid size={12}>
                  <ToggleButtonGroup exclusive value={form.status} onChange={(_, v) => v && setForm((f) => ({ ...f, status: v }))} aria-label="모집 상태" size="small">
                    <ToggleButton value="open">모집 중</ToggleButton>
                    <ToggleButton value="closed">마감</ToggleButton>
                  </ToggleButtonGroup>
                </Grid>
              )}
            </Grid>
          </Paper>
        )}

        {form.category === 'event' && (
          <Paper variant="outlined" sx={{ p: 2.5, bgcolor: 'background.soft', borderColor: 'blue.100' }}>
            <Typography variant="subtitle2" sx={{ mb: 2 }}>
              대회 기간
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField type="date" label="시작일" {...field('start')} slotProps={{ inputLabel: { shrink: true } }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField type="date" label="종료일" {...field('end')} slotProps={{ inputLabel: { shrink: true } }} />
              </Grid>
            </Grid>
          </Paper>
        )}

        {form.category === 'review' && (
          <Paper variant="outlined" sx={{ p: 2.5, bgcolor: 'background.soft', borderColor: 'blue.100' }}>
            <Typography variant="subtitle2" sx={{ mb: 2 }}>
              리뷰 정보
            </Typography>
            <TextField label="제품 이름" placeholder="예: 라켓, 스트링, 신발 이름" {...field('product')} />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 2 }}>
              <Typography variant="body2" color="text.secondary" id="rating-label">
                평점
              </Typography>
              <Rating
                value={Number(form.rating)}
                onChange={(_, v) => {
                  setForm((f) => ({ ...f, rating: v ?? 0 }))
                  setErrors((err) => ({ ...err, rating: undefined }))
                }}
                aria-labelledby="rating-label"
              />
              {errors.rating && (
                <Typography variant="caption" color="error">
                  {errors.rating}
                </Typography>
              )}
            </Box>
          </Paper>
        )}

        <TextField label="제목" placeholder="제목을 입력하세요 (2~60자)" {...field('title', { helperText: `${form.title.length}/60` })} slotProps={{ htmlInput: { maxLength: 60 } }} />
        <TextField label="내용" placeholder="내용을 입력하세요 (10자 이상)" multiline minRows={10} {...field('content')} />

        <Box>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            사진 ({images.length}/{MAX_IMAGES})
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {images.length < MAX_IMAGES && (
              <Box
                component="label"
                sx={{ width: 96, height: 96, borderRadius: '12px', border: '1.5px dashed', borderColor: 'grey.300', display: 'grid', placeItems: 'center', color: 'text.secondary', cursor: 'pointer', '&:hover': { borderColor: 'primary.main', color: 'primary.main' }, '&:focus-within': { outline: '2px solid', outlineColor: 'primary.main' } }}
              >
                <AddPhotoAlternateOutlinedIcon />
                <input type="file" accept="image/*" multiple onChange={addImages} aria-label="사진 추가" style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }} />
              </Box>
            )}
            {images.map((img, i) => (
              <Box key={img.url} sx={{ position: 'relative', width: 96, height: 96 }}>
                <Box component="img" src={img.url} alt={`첨부 사진 ${i + 1}: ${img.name}`} sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
                <IconButton
                  size="small"
                  aria-label={`사진 ${i + 1} 삭제`}
                  onClick={() => {
                    URL.revokeObjectURL(img.url)
                    setImages((list) => list.filter((x) => x.url !== img.url))
                  }}
                  sx={{ position: 'absolute', top: 4, right: 4, bgcolor: 'rgba(7,30,61,0.7)', color: '#FFFFFF', '&:hover': { bgcolor: 'navy' } }}
                >
                  <CloseRoundedIcon sx={{ fontSize: 14 }} />
                </IconButton>
              </Box>
            ))}
          </Box>
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
            한 장에 5MB까지, 최대 5장. 디자인 초안이라 미리보기만 되고 업로드되지 않아요.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, pt: 1 }}>
          <Button variant="outlined" size="large" onClick={cancel}>
            취소
          </Button>
          <Button type="submit" variant="contained" size="large">
            {isEdit ? '수정하기' : '등록하기'}
          </Button>
        </Box>
      </Box>

      <ConfirmDialog
        open={leaveOpen}
        title="작성 중인 내용이 있어요"
        description="페이지를 나가면 작성한 내용이 사라져요."
        confirmLabel="나가기"
        danger
        onClose={() => setLeaveOpen(false)}
        onConfirm={() => navigate(-1)}
      />
    </PageContainer>
  )
}
