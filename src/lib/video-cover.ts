// Use clinic-owned illustrations so a video thumbnail cannot expose a face.
export function videoCover(title: string) {
  if (/아킬레스|종아리/.test(title)) return "/images/pain-guide/activity-achilles.webp";
  if (/발바닥|족저|뒤꿈치/.test(title)) return "/images/pain-guide/daily-slippers.webp";
  if (/무릎/.test(title)) return "/images/pain-guide/stairs.webp";
  if (/허리|좌골|장요근|다리/.test(title)) return "/images/pain-guide/leg.webp";
  if (/어깨|오십견/.test(title)) return "/images/pain-guide/daily-shoulder-test.webp";
  if (/다이어트|감비환|체중/.test(title)) return "/visit-media/gambi.webp";
  if (/레이저|피부|제모/.test(title)) return "/images/clinic/laser-room.webp";
  return "/images/clinic/therapy-hall.webp";
}
