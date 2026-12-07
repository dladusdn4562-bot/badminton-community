// 목업 댓글 (DB 대신 사용). parentId가 있으면 대댓글이다.
export const COMMENTS = [
  { id: 'c1', postId: 'p1', authorId: 'u1', parentId: null, content: '토요일 10시 게스트 2명 더 가능해요!', createdAt: '2026-12-07T09:10:00+09:00', likes: 3 },
  { id: 'c2', postId: 'p1', authorId: 'u2', parentId: 'c1', mention: '드롭샷', content: '저 참여할게요! D조입니다.', createdAt: '2026-12-07T09:14:00+09:00', likes: 1 },
  { id: 'c3', postId: 'p1', authorId: 'u4', parentId: null, content: '초심도 같이 쳐도 될까요?', createdAt: '2026-12-07T09:20:00+09:00', likes: 0, deleted: true },
  { id: 'c4', postId: 'p1', authorId: 'u1', parentId: 'c3', mention: '헤어핀요정', content: '이번에는 C~D조 위주라서요, 다음에 초심 모임 열면 꼭 알려 드릴게요!', createdAt: '2026-12-07T09:25:00+09:00', likes: 2 },
  { id: 'c5', postId: 'p1', authorId: 'u7', parentId: null, content: '주차 가능한가요?', createdAt: '2026-12-07T09:40:00+09:00', likes: 0, edited: true },

  { id: 'c6', postId: 'p2', authorId: 'u4', parentId: null, content: '3번 진짜 공감해요. 계속 꽉 쥐고 쳤네요 😂', createdAt: '2026-12-06T22:00:00+09:00', likes: 8 },
  { id: 'c7', postId: 'p2', authorId: 'u3', parentId: 'c6', mention: '헤어핀요정', content: '처음엔 다들 그래요. 계란 쥐듯이 가볍게 시작해 보세요.', createdAt: '2026-12-06T22:15:00+09:00', likes: 5 },
  { id: 'c8', postId: 'p2', authorId: 'u6', parentId: null, content: '라켓 밸런스도 영향 있을까요?', createdAt: '2026-12-06T23:02:00+09:00', likes: 2 },
  { id: 'c9', postId: 'p2', authorId: 'u2', parentId: null, content: '저장해 두고 다음 레슨 때 해 볼게요.', createdAt: '2026-12-07T06:40:00+09:00', likes: 1 },

  // p3 송년 대회 (대전)
  { id: 'c10', postId: 'p3', authorId: 'u5', parentId: null, content: '클럽 단위로 단체 접수도 되나요?', createdAt: '2026-12-05T11:20:00+09:00', likes: 2 },
  { id: 'c11', postId: 'p3', authorId: 'u8', parentId: 'c10', mention: '클리어장인', content: '네, 클럽 대표자가 한 번에 접수하시면 됩니다.', createdAt: '2026-12-05T12:05:00+09:00', likes: 3 },
  { id: 'c12', postId: 'p3', authorId: 'u3', parentId: null, content: '혼복 C조 자리 남았는지 궁금하네요.', createdAt: '2026-12-06T09:30:00+09:00', likes: 0 },

  // p4 헤드헤비 라켓 후기
  { id: 'c13', postId: 'p4', authorId: 'u2', parentId: null, content: '3자루 중에 수비까지 괜찮았던 건 어떤 거였어요?', createdAt: '2026-12-04T20:10:00+09:00', likes: 4 },
  { id: 'c14', postId: 'p4', authorId: 'u6', parentId: 'c13', mention: '셔틀러', content: '밸런스가 조금 덜 헤비한 두 번째 라켓이 제일 무난했어요.', createdAt: '2026-12-04T20:40:00+09:00', likes: 6 },
  { id: 'c15', postId: 'p4', authorId: 'u4', parentId: null, content: '입문자는 4U부터 시작하라는 말 꼭 기억할게요!', createdAt: '2026-12-05T08:15:00+09:00', likes: 2 },
  { id: 'c16', postId: 'p4', authorId: 'u3', parentId: null, content: '손목 힘 얘기 공감합니다. 레슨생들한테도 그렇게 권해요.', createdAt: '2026-12-05T13:00:00+09:00', likes: 5 },

  // p5 수원 블루윙 신입 모집
  { id: 'c17', postId: 'p5', authorId: 'u7', parentId: null, content: '첫 방문 체험은 미리 연락드려야 하나요?', createdAt: '2026-12-03T14:30:00+09:00', likes: 1 },
  { id: 'c18', postId: 'p5', authorId: 'u5', parentId: 'c17', mention: '푸시앤넷', content: '편하게 오셔도 되는데, 댓글 남겨 주시면 라켓도 빌려 드려요!', createdAt: '2026-12-03T15:00:00+09:00', likes: 2 },
  { id: 'c19', postId: 'p5', authorId: 'u4', parentId: null, content: '초심도 리그전 참여할 수 있나요?', createdAt: '2026-12-04T19:45:00+09:00', likes: 0 },

  // p6 입문 6개월 랠리 자랑
  { id: 'c20', postId: 'p6', authorId: 'u1', parentId: null, content: '축하해요! 저도 처음 20번 넘겼을 때 엄청 뿌듯했어요 👏', createdAt: '2026-12-07T08:05:00+09:00', likes: 3 },
  { id: 'c21', postId: 'p6', authorId: 'u3', parentId: null, content: '벽치기 매일 10분만 해도 금방 늘어요. 화이팅!', createdAt: '2026-12-07T08:40:00+09:00', likes: 5 },
  { id: 'c22', postId: 'p6', authorId: 'u4', parentId: 'c21', mention: '스매시킹', content: '오늘부터 벽치기 시작해 볼게요!', createdAt: '2026-12-07T09:02:00+09:00', likes: 1 },

  // p7 혼복 파트너 구함
  { id: 'c23', postId: 'p7', authorId: 'u4', parentId: null, content: '초심이라 아쉽네요. 좋은 파트너 만나시길!', createdAt: '2026-12-06T15:30:00+09:00', likes: 1 },
  { id: 'c24', postId: 'p7', authorId: 'u7', parentId: null, content: '주변에 D조 여성분 계신지 클럽에 물어볼게요.', createdAt: '2026-12-06T18:10:00+09:00', likes: 2 },

  // p8 송도 게스트 마감
  { id: 'c25', postId: 'p8', authorId: 'u2', parentId: null, content: '다음 주에도 꼭 올려 주세요!', createdAt: '2026-12-05T19:00:00+09:00', likes: 1 },
  { id: 'c26', postId: 'p8', authorId: 'u7', parentId: 'c25', mention: '셔틀러', content: '네, 수요일쯤 올릴게요.', createdAt: '2026-12-05T19:30:00+09:00', likes: 0 },

  // p9 복식 로테이션
  { id: 'c27', postId: 'p9', authorId: 'u1', parentId: null, content: '"띄우면 좌우, 내리면 앞뒤" 이거 하나로 정리되네요. 감사합니다!', createdAt: '2026-12-02T21:00:00+09:00', likes: 9 },
  { id: 'c28', postId: 'p9', authorId: 'u6', parentId: null, content: '혼복일 때도 똑같이 적용하면 되나요?', createdAt: '2026-12-03T08:30:00+09:00', likes: 4 },
  { id: 'c29', postId: 'p9', authorId: 'u3', parentId: 'c28', mention: '라켓수집가', content: '혼복은 기본 포지션이 조금 달라서 다음 글에서 따로 정리할게요.', createdAt: '2026-12-03T09:10:00+09:00', likes: 7 },
  { id: 'c30', postId: 'p9', authorId: 'u4', parentId: null, content: '그림으로도 보고 싶어요!', createdAt: '2026-12-03T12:00:00+09:00', likes: 3 },

  // p10 신년 오픈 대회 (수원)
  { id: 'c31', postId: 'p10', authorId: 'u5', parentId: null, content: '우리 클럽도 단체로 나가 볼까 고민 중이에요.', createdAt: '2026-12-01T12:00:00+09:00', likes: 2 },
  { id: 'c32', postId: 'p10', authorId: 'u2', parentId: null, content: '접수 시작하면 알림 받고 싶네요.', createdAt: '2026-12-02T09:00:00+09:00', likes: 1 },

  // p11 고양시 교류전
  { id: 'c33', postId: 'p11', authorId: 'u7', parentId: null, content: '인천 클럽도 참가 가능한가요?', createdAt: '2026-11-29T14:00:00+09:00', likes: 0 },
  { id: 'c34', postId: 'p11', authorId: 'u8', parentId: 'c33', mention: '푸시앤넷', content: '고양시 외 클럽도 신청 가능하다고 안내받았어요.', createdAt: '2026-11-29T16:20:00+09:00', likes: 2 },

  // p12 스트링 텐션 비교
  { id: 'c35', postId: 'p12', authorId: 'u3', parentId: null, content: '동호인은 24~26파운드가 제일 무난하다고 봐요.', createdAt: '2026-11-30T23:00:00+09:00', likes: 6 },
  { id: 'c36', postId: 'p12', authorId: 'u2', parentId: null, content: '텐션 올렸다가 팔꿈치 아팠던 1인입니다…', createdAt: '2026-12-01T08:20:00+09:00', likes: 4 },
  { id: 'c37', postId: 'p12', authorId: 'u6', parentId: 'c36', mention: '셔틀러', content: '저도 그래서 다시 내렸어요. 몸이 먼저입니다!', createdAt: '2026-12-01T09:00:00+09:00', likes: 3 },

  // p13 입문용 배드민턴화
  { id: 'c38', postId: 'p13', authorId: 'u4', parentId: null, content: '사이즈는 평소 신는 운동화랑 똑같이 가면 되나요?', createdAt: '2026-11-28T13:00:00+09:00', likes: 1 },
  { id: 'c39', postId: 'p13', authorId: 'u2', parentId: 'c38', mention: '헤어핀요정', content: '저는 반 치수 크게 샀어요. 두꺼운 양말 신으면 딱 맞아요.', createdAt: '2026-11-28T14:10:00+09:00', likes: 2 },

  // p14 송도 콕콕 클럽
  { id: 'c40', postId: 'p14', authorId: 'u4', parentId: null, content: '초심자 레슨반은 몇 명 정도 있나요?', createdAt: '2026-11-27T12:00:00+09:00', likes: 0 },
  { id: 'c41', postId: 'p14', authorId: 'u7', parentId: 'c40', mention: '헤어핀요정', content: '지금 5명이고, 코치님 한 분이 봐 주세요!', createdAt: '2026-11-27T13:30:00+09:00', likes: 1 },
  { id: 'c42', postId: 'p14', authorId: 'u5', parentId: null, content: '주말 오전반 좋네요. 놀러 한번 갈게요.', createdAt: '2026-11-28T10:00:00+09:00', likes: 1 },

  // p15 셔틀콕 가격
  { id: 'c43', postId: 'p15', authorId: 'u6', parentId: null, content: '클럽 단위로 공동구매하면 그나마 저렴해요.', createdAt: '2026-11-26T21:00:00+09:00', likes: 5 },
  { id: 'c44', postId: 'p15', authorId: 'u2', parentId: null, content: '요즘 진짜 부담돼요. 연습용은 저렴한 걸로 쓰고 있어요.', createdAt: '2026-11-26T22:30:00+09:00', likes: 3 },
  { id: 'c45', postId: 'p15', authorId: 'u3', parentId: null, content: '거위털이 오리털보다 오래 가서 결국 비슷하더라고요.', createdAt: '2026-11-27T08:00:00+09:00', likes: 4 },
  { id: 'c46', postId: 'p15', authorId: 'u1', parentId: 'c45', mention: '스매시킹', content: '오 그건 생각 못 했네요. 다음엔 거위털로 사 볼게요.', createdAt: '2026-11-27T09:15:00+09:00', likes: 2 },

  // p16 드롭샷 연습 루틴
  { id: 'c47', postId: 'p16', authorId: 'u4', parentId: null, content: '하프 스매시랑 드롭 섞는 거 꼭 따라 해 볼게요!', createdAt: '2026-11-22T12:00:00+09:00', likes: 2 },
  { id: 'c48', postId: 'p16', authorId: 'u3', parentId: null, content: '스윙을 끝까지 똑같이 가져가는 게 핵심이죠. 좋은 루틴이에요.', createdAt: '2026-11-22T15:30:00+09:00', likes: 6 },
  { id: 'c49', postId: 'p16', authorId: 'u1', parentId: 'c48', mention: '스매시킹', content: '코치님한테 칭찬받으니 더 열심히 하게 되네요 😊', createdAt: '2026-11-22T16:00:00+09:00', likes: 3 },

  // p17 수원 화요일 게스트
  { id: 'c50', postId: 'p17', authorId: 'u6', parentId: null, content: 'C조 1명 참여 가능할까요?', createdAt: '2026-12-06T10:30:00+09:00', likes: 0 },
  { id: 'c51', postId: 'p17', authorId: 'u5', parentId: 'c50', mention: '라켓수집가', content: '네! 7시까지 오시면 됩니다.', createdAt: '2026-12-06T11:00:00+09:00', likes: 1 },

  // p18 국제 대회 남복 결승
  { id: 'c52', postId: 'p18', authorId: 'u6', parentId: null, content: '마지막 랠리 몇 번을 돌려 봤는지 모르겠어요.', createdAt: '2026-11-26T08:00:00+09:00', likes: 7 },
  { id: 'c53', postId: 'p18', authorId: 'u2', parentId: null, content: '네트 앞 푸시 싸움 보고 복식 다시 배우고 싶어졌어요.', createdAt: '2026-11-26T09:30:00+09:00', likes: 4 },
  { id: 'c54', postId: 'p18', authorId: 'u7', parentId: null, content: '다시 보기 링크 아시는 분 계신가요?', createdAt: '2026-11-26T12:00:00+09:00', likes: 1, deleted: true },
  { id: 'c55', postId: 'p18', authorId: 'u3', parentId: 'c54', mention: '푸시앤넷', content: '대회 공식 채널에 하이라이트 올라와 있어요.', createdAt: '2026-11-26T12:30:00+09:00', likes: 2 },

  // p19 잠실 게스트 마감
  { id: 'c56', postId: 'p19', authorId: 'u2', parentId: null, content: '다음에 또 불러 주세요!', createdAt: '2026-11-20T19:00:00+09:00', likes: 1 },
  { id: 'c57', postId: 'p19', authorId: 'u1', parentId: 'c56', mention: '셔틀러', content: '네, 다음 모집 때 먼저 연락드릴게요!', createdAt: '2026-11-20T19:20:00+09:00', likes: 1 },

  // p20 무릎 보호대
  { id: 'c58', postId: 'p20', authorId: 'u3', parentId: null, content: '보호대보다 착지 자세랑 하체 근력 운동을 먼저 추천해요.', createdAt: '2026-11-24T14:00:00+09:00', likes: 8 },
  { id: 'c59', postId: 'p20', authorId: 'u1', parentId: null, content: '저는 슬리브형 쓰는데 가볍고 괜찮아요.', createdAt: '2026-11-24T15:30:00+09:00', likes: 3 },
  { id: 'c60', postId: 'p20', authorId: 'u6', parentId: null, content: '통증이 계속되면 병원 먼저 가 보세요!', createdAt: '2026-11-24T18:00:00+09:00', likes: 5 },

  // p21 클럽 첫날 매너
  { id: 'c61', postId: 'p21', authorId: 'u4', parentId: null, content: '셔틀콕 한 통 챙겨 가는 거 몰랐어요. 감사합니다!', createdAt: '2026-11-19T12:00:00+09:00', likes: 4 },
  { id: 'c62', postId: 'p21', authorId: 'u7', parentId: null, content: '운영진 입장에서 정말 공감되는 글이에요 👍', createdAt: '2026-11-19T18:30:00+09:00', likes: 3 },

  // p22 분당 스매시 레슨반
  { id: 'c63', postId: 'p22', authorId: 'u4', parentId: null, content: '정원 다 찼나요? 다음 기수도 열리면 좋겠어요.', createdAt: '2026-11-18T13:00:00+09:00', likes: 1 },
  { id: 'c64', postId: 'p22', authorId: 'u3', parentId: 'c63', mention: '헤어핀요정', content: '이번 기수는 마감됐어요. 1월에 다음 기수 공지 올릴게요!', createdAt: '2026-11-18T14:00:00+09:00', likes: 2 },
]

// 화면에 보이는 댓글 수 (삭제된 댓글은 세지 않음, 상세 화면과 같은 기준)
export const countComments = (postId) => COMMENTS.filter((c) => c.postId === postId && !c.deleted).length

export const getComments = (postId) => COMMENTS.filter((c) => c.postId === postId)
