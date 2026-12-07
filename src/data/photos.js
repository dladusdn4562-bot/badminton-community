// 실사 이미지: 모두 Unsplash 무료 사진 (Unsplash License)
// 무드 기준: Sporty & Clean (실내 코트, 블루·그린 톤, 깔끔한 배경)
import heroSmash from '../assets/images/hero-smash.jpg'
import smashPortrait from '../assets/images/smash-portrait.jpg'
import doublesBlueCourt from '../assets/images/doubles-blue-court.jpg'
import courtBlueWall from '../assets/images/court-blue-wall.jpg'
import courtsEmpty from '../assets/images/courts-empty.jpg'
import shuttleOnNet from '../assets/images/shuttle-on-net.jpg'
import shuttleOnLine from '../assets/images/shuttle-on-line.jpg'
import racketsOnCourt from '../assets/images/rackets-on-court.jpg'
import racketOrange from '../assets/images/racket-orange.jpg'
import racketStrings from '../assets/images/racket-strings.jpg'
import shuttleCloseup from '../assets/images/shuttle-closeup.jpg'
import rallyJoy from '../assets/images/rally-joy.jpg'
import playerReady from '../assets/images/player-ready.jpg'
import shuttleHandNet from '../assets/images/shuttle-hand-net.jpg'
import shuttlesOnRacket from '../assets/images/shuttles-on-racket.jpg'
import shuttleLime from '../assets/images/shuttle-lime.jpg'
import playerRacketCheck from '../assets/images/player-racket-check.jpg'
import arenaSeats from '../assets/images/arena-seats.jpg'
import racketsMono from '../assets/images/rackets-mono.jpg'
import kneeBrace from '../assets/images/knee-brace.jpg'
import shuttlePavement from '../assets/images/shuttle-pavement.jpg'
import courtShoes from '../assets/images/court-shoes.jpg'
import racketsRedGrass from '../assets/images/rackets-red-grass.jpg'

const photo = (src, alt, author, username, slug) => ({
  src,
  alt,
  author,
  authorUrl: `https://unsplash.com/@${username}?utm_source=shuttletalk&utm_medium=referral`,
  url: `https://unsplash.com/photos/${slug}?utm_source=shuttletalk&utm_medium=referral`,
})

export const PHOTOS = {
  heroSmash: photo(heroSmash, '실내 코트에서 점프 스매시를 하는 배드민턴 선수', 'Muktasim Azlan', 'muktasimazlan', 'rjWfNR_AC5g'),
  smashPortrait: photo(smashPortrait, '빨간 유니폼을 입고 높이 뛰어올라 셔틀콕을 치는 선수', 'Irish83', 'irish83', 'sxwRpLJTuXc'),
  doublesBlueCourt: photo(doublesBlueCourt, '파란 실내 코트에서 복식 경기를 하는 네 사람', 'Evan Marvell', 'evan_marvell', '0Zq9PQJvEv8'),
  courtBlueWall: photo(courtBlueWall, '파란 벽과 바닥의 실내 배드민턴 코트', 'Palak Pitroda', 'palak_pitroda', 'R3S6YdeHA6A'),
  courtsEmpty: photo(courtsEmpty, '비어 있는 파란 바닥의 실내 배드민턴 코트들', 'Palak Pitroda', 'palak_pitroda', 'AILEpOyczIk'),
  shuttleOnNet: photo(shuttleOnNet, '파란 코트 위 네트에 걸린 하얀 셔틀콕', 'Stephan Rothe', 'stero', 'VePgmkq3hHI'),
  shuttleOnLine: photo(shuttleOnLine, '초록 코트의 흰 라인 위에 놓인 셔틀콕', 'Saif71.com', 'saif71', 'IHYoOsWkufQ'),
  racketsOnCourt: photo(racketsOnCourt, '초록 코트 위에 놓인 라켓 두 자루와 셔틀콕', 'Irish83', 'irish83', 'lzRRQNHFz4c'),
  racketOrange: photo(racketOrange, '초록 바닥 위 주황색 라켓과 셔틀콕', 'Allison Saeng', 'allisonsaeng', 'VRqmHMYMq1c'),
  racketStrings: photo(racketStrings, '셔틀콕들이 둘러싼 라켓과 스트링', 'Irish83', 'irish83', 'aFZ1F3y-ZtU'),
  shuttleCloseup: photo(shuttleCloseup, '초록 코트 위 거위털 셔틀콕 클로즈업', 'Ogie', 'oura', 'UdtCoSwD4Qs'),
  rallyJoy: photo(rallyJoy, '파란 벽 체육관에서 웃으며 배드민턴을 치는 동호인들', 'Centre for Ageing Better', 'ageing_better', '4gNy9e_ybfM'),
  playerReady: photo(playerReady, '여러 코트가 이어진 체육관에서 셔틀콕을 들고 서브를 준비하는 선수', 'Muktasim Azlan', 'muktasimazlan', 'tkVwhG6yqKo'),
  shuttleHandNet: photo(shuttleHandNet, '네트 너머로 셔틀콕을 건네는 손', 'Stephan Rothe', 'stero', 'WA8hwOUyezg'),
  shuttlesOnRacket: photo(shuttlesOnRacket, '라켓 위에 놓인 거위털 셔틀콕 두 개', 'Tony Chen', 'tony1218', 'sURl3RaOAzU'),
  shuttleLime: photo(shuttleLime, '어두운 배경 속 라임색 플라스틱 셔틀콕', 'Sleeba Thomas', 'sleeba_thomas', '9-2h-tto1EA'),
  playerRacketCheck: photo(playerRacketCheck, '실내 체육관에서 라켓 스트링을 살펴보는 선수', 'Muktasim Azlan', 'muktasimazlan', 'I8tUdOReogY'),
  arenaSeats: photo(arenaSeats, '관중석이 둘러싼 넓은 실내 경기장', 'ARTO SURAJ', 'artosuraj', '_XlTp6nHbm0'),
  racketsMono: photo(racketsMono, '잔디 위에 엇갈려 놓인 라켓 두 자루와 셔틀콕 (흑백)', '炫铭', 'xuanming', 'o1ErNK25H1Q'),
  kneeBrace: photo(kneeBrace, '무릎 보호대를 차고 물을 마시며 쉬는 사람', 'Eagle Media Pro', 'eaglemediapro', '246P33S3aFk'),
  shuttlePavement: photo(shuttlePavement, '바닥에 떨어져 있는 흰 플라스틱 셔틀콕', 'Seungmin Yoon', 'yoonlog', 'VW_SR6XvWr8'),
  courtShoes: photo(courtShoes, '고무 밑창의 흰색 실내 코트화 한 켤레', 'Tony Chen', 'tony1218', 'LIR5VDYMaaA'),
  racketsRedGrass: photo(racketsRedGrass, '잔디 위에 엇갈려 놓인 빨간 라켓 두 자루와 셔틀콕', '炫铭', 'xuanming', 'U5epRU6sY_A'),
}

export const PHOTO_LIST = Object.values(PHOTOS)
