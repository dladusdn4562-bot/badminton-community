import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded'
import SubdirectoryArrowRightRoundedIcon from '@mui/icons-material/SubdirectoryArrowRightRounded'
import ProfilePopover from './ProfilePopover.jsx'
import GradeBadge from './GradeBadge.jsx'
import LikeButton from './LikeButton.jsx'
import CommentInput from './CommentInput.jsx'
import ReportDialog from './ReportDialog.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'
import { getUser } from '../data/users.js'
import { relativeTime } from '../lib/format.js'
import { useCommentLike } from '../hooks/useReactions.js'
import useMockSession from '../hooks/useMockSession.js'

export default function CommentItem({ comment, isReply, postAuthorId, onReply, onEdit, onDelete }) {
  const { user, requireLogin } = useMockSession()
  const author = getUser(comment.authorId)
  const { liked, count, toggle } = useCommentLike(comment.id)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [editing, setEditing] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const mine = user?.id === comment.authorId

  const wrapperSx = {
    display: 'flex',
    gap: 1,
    py: 2,
    pl: isReply ? { xs: 2, sm: 4 } : 0,
    bgcolor: isReply ? 'background.soft' : 'transparent',
    borderRadius: isReply ? '12px' : 0,
    pr: isReply ? 2 : 0,
    mt: isReply ? 1 : 0,
  }

  if (comment.deleted) {
    return (
      <Box sx={{ ...wrapperSx, color: 'text.disabled' }}>
        <Typography variant="body2">삭제된 댓글입니다.</Typography>
      </Box>
    )
  }

  return (
    <Box sx={wrapperSx}>
      {isReply && <SubdirectoryArrowRightRoundedIcon sx={{ fontSize: 18, color: 'grey.400', mt: 0.25 }} aria-hidden />}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
          <ProfilePopover user={author} avatarSize={26} />
          {author && <GradeBadge grade={author.grade} />}
          {author && (
            <Typography variant="caption" color="text.secondary">
              {author.region}
            </Typography>
          )}
          {comment.authorId === postAuthorId && (
            <Box component="span" sx={{ px: 0.75, height: 20, display: 'inline-flex', alignItems: 'center', borderRadius: '6px', bgcolor: 'primary.main', color: '#FFFFFF', fontSize: '0.6875rem', fontWeight: 700 }}>
              작성자
            </Box>
          )}
          <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
            {relativeTime(comment.createdAt)}
            {comment.edited && ' (수정됨)'}
          </Typography>
        </Box>

        {editing ? (
          <Box sx={{ mt: 1 }}>
            <CommentInput
              initialValue={comment.content}
              submitLabel="수정"
              autoFocus
              onCancel={() => setEditing(false)}
              onSubmit={(text) => {
                onEdit(comment.id, text)
                setEditing(false)
              }}
            />
          </Box>
        ) : (
          <Typography variant="body1" sx={{ mt: 0.75, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
            {comment.mention && (
              <Box component="span" sx={{ color: 'primary.main', fontWeight: 700, mr: 0.5 }}>
                @{comment.mention}
              </Box>
            )}
            {comment.content}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 0.75 }}>
          <LikeButton variant="text" liked={liked} count={count} onToggle={toggle} label="댓글 좋아요" />
          <ButtonBase
            onClick={() => requireLogin(() => onReply(comment), '답글을 남기려면 로그인이 필요해요.')}
            sx={{ fontSize: '0.8125rem', fontWeight: 700, color: 'text.secondary', px: 0.5, borderRadius: 1, '&:hover': { color: 'primary.main' } }}
          >
            답글
          </ButtonBase>
          <IconButton size="small" aria-label="댓글 메뉴" onClick={(e) => setMenuAnchor(e.currentTarget)} sx={{ ml: 'auto', color: 'grey.400' }}>
            <MoreHorizRoundedIcon fontSize="small" />
          </IconButton>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
            {mine
              ? [
                  <MenuItem key="edit" onClick={() => { setMenuAnchor(null); setEditing(true) }}>
                    수정
                  </MenuItem>,
                  <MenuItem key="delete" onClick={() => { setMenuAnchor(null); setConfirmOpen(true) }} sx={{ color: 'error.main' }}>
                    삭제
                  </MenuItem>,
                ]
              : (
                  <MenuItem onClick={() => { setMenuAnchor(null); requireLogin(() => setReportOpen(true), '신고하려면 로그인이 필요해요.') }}>
                    신고
                  </MenuItem>
                )}
          </Menu>
        </Box>
      </Box>

      <ReportDialog open={reportOpen} target="댓글" onClose={() => setReportOpen(false)} />
      <ConfirmDialog
        open={confirmOpen}
        title="댓글을 삭제할까요?"
        description="답글이 있으면 '삭제된 댓글입니다.'로 표시돼요."
        confirmLabel="삭제"
        danger
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false)
          onDelete(comment.id)
        }}
      />
    </Box>
  )
}
