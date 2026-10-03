export interface Photo {
  name: string
  url: string
  text?: string
  link?: string
}

const photos: Photo[] = [
  { name: 'WinterARC begins', url: 'https://i.postimg.cc/Wbsz735f/In-Shot-20261003-180206921.jpg', text: '#exams' },
  { name: 'I totally forgot about this project!', url: 'https://i.postimg.cc/cJ8C1Jn0/2e9d660d82d3a09bd3c02da84afbebfb.jpg', text: '#Before1stProf', link: 'Update(casual)' },
]

export default photos
