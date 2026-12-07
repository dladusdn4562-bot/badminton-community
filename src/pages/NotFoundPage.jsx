import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import PageContainer from '../components/PageContainer.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function NotFoundPage({ message = '페이지를 찾을 수 없어요.' }) {
  return (
    <PageContainer narrow sx={{ py: 10 }}>
      <EmptyState
        title={message}
        description="셔틀콕이 코트 밖으로 나갔나 봐요. 주소를 다시 확인해 주세요."
        action={
          <Button component={RouterLink} to="/" variant="contained">
            홈으로 가기
          </Button>
        }
      />
    </PageContainer>
  )
}
