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
}

export const PHOTO_LIST = Object.values(PHOTOS)
