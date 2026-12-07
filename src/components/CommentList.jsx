import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import CommentItem from './CommentItem.jsx'
import CommentInput from './CommentInput.jsx'
import { getComments } from '../data/comments.js'
import { getUser } from '../data/users.js'
import useMockSession from '../hooks/useMockSession.js'
import { showToast } from '../hooks/useToast.js'

const DRAFT_NOTE = '디자인 초안이라 새로고침하면 사라져요.'

// 오래된 순, 대댓글은 부모 아래 1단계. 답글에 다시 답글을 달면 같은 부모에 @닉네임으로 붙는다
export default function CommentList({ postId, postAuthorId }) {
  const { user } = useMockSession()
  const navigate = useNavigate()
  const location = useLocation()
  const [comments, setComments] = useState(() => getComments(postId))
  const [replyTo, setReplyTo] = useState(null)

  const threads = useMemo(() => {
    const byOld = [...comments].sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    return byOld
      .filter((c) => !c.parentId)
      .map((parent) => ({ parent, replies: byOld.filter((c) => c.parentId === parent.id) }))
      .filter(({ parent, replies }) => !parent.deleted || replies.length > 0)
  }, [comments])

  const visibleCount = comments.filter((c) => !c.deleted).length

  const add = (content, parent) => {
    const comment = {
      id: `local-${Date.now()}`,
      postId,
      authorId: user.id,
      parentId: parent ? (parent.parentId ?? parent.id) : null,
      mention: parent ? getMention(parent) : undefined,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
    }
    setComments((list) => [...list, comment])
    setReplyTo(null)
    showToast(`댓글을 남겼어요. ${DRAFT_NOTE}`)
  }

  const edit = (id, content) => {
    setComments((list) => list.map((c) => (c.id === id ? { ...c, content, edited: true } : c)))
    showToast(`댓글을 수정했어요. ${DRAFT_NOTE}`)
  }

  const remove = (id) => {
    setComments((list) => {
      const hasReplies = list.some((c) => c.parentId === id)
      return hasReplies ? list.map((c) => (c.id === id ? { ...c, deleted: true } : c)) : list.filter((c) => c.id !== id)
    })
    showToast('댓글을 삭제했어요.')
  }

  const renderReplyInput = (parentId) =>
    replyTo && (replyTo.parentId ?? replyTo.id) === parentId && (
      <Box sx={{ pl: { xs: 2, sm: 4 }, py: 1.5 }}>
        <CommentInput mention={getMention(replyTo)} autoFocus submitLabel="답글 등록" onCancel={() => setReplyTo(null)} onSubmit={(text) => add(text, replyTo)} />
      </Box>
    )

  return (
    <Box component="section" aria-labelledby="comments-title">
      <Typography id="comments-title" variant="h3" component="h2" sx={{ mb: 1 }}>
        댓글{' '}
        <Box component="span" sx={{ color: 'primary.main' }}>
          {visibleCount}
        </Box>
      </Typography>

      {threads.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
          아직 댓글이 없어요. 첫 댓글을 남겨 보세요.
        </Typography>
      )}

      {threads.map(({ parent, replies }) => (
        <Box key={parent.id}>
          <CommentItem comment={parent} postAuthorId={postAuthorId} onReply={setReplyTo} onEdit={edit} onDelete={remove} />
          {replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} isReply postAuthorId={postAuthorId} onReply={setReplyTo} onEdit={edit} onDelete={remove} />
          ))}
          {renderReplyInput(parent.id)}
          <Divider sx={{ mt: 1 }} />
        </Box>
      ))}

      <Box sx={{ mt: 3 }}>
        {user ? (
          <CommentInput onSubmit={(text) => add(text, null)} />
        ) : (
          <Button
            fullWidth
            variant="tinted"
            size="large"
            onClick={() => navigate('/login', { state: { from: location.pathname } })}
            sx={{ borderRadius: '12px' }}
          >
            로그인하고 댓글 남기기
          </Button>
        )}
      </Box>
    </Box>
  )
}

// 답글을 단 대상 댓글의 작성자를 @닉네임으로 언급한다
function getMention(comment) {
  return getUser(comment.authorId)?.nickname
}
