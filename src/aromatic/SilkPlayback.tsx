import { useEffect, useState } from 'react'
import { silkPlaybackRate } from './motion'
import mobileVideo from './seda-fluida.webm'
import desktopVideo from './seda-fluida-hd.webm'

const phone = '(max-width: 560px)'

function hasTransparency(video: HTMLVideoElement) {
  const test = document.createElement('canvas')
  test.width = 12
  test.height = 8
  const context = test.getContext('2d')
  if (!context) return false
  context.drawImage(video, 0, 0, test.width, test.height)
  const data = context.getImageData(0, 0, test.width, test.height).data
  let transparent = false
  let drawn = false
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 10) transparent = true
    if (data[i] > 180) drawn = true
  }
  return transparent && drawn
}

export default function SilkPlayback() {
  const [compact, setCompact] = useState(() => matchMedia(phone).matches)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    const media = matchMedia(phone)
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  if (unavailable) return null
  const source = compact ? mobileVideo : desktopVideo

  return <video key={source} className="aroma-loop" src={source} muted playsInline loop autoPlay
    disablePictureInPicture preload="auto" tabIndex={-1}
    onError={() => setUnavailable(true)}
    onLoadedData={event => {
      const video = event.currentTarget
      video.playbackRate = silkPlaybackRate
      // A browser can decode WebM while dropping the alpha channel.
      if (!hasTransparency(video)) {
        setUnavailable(true)
        return
      }
      void video.play().then(() => video.classList.add('is-ready'), () => setUnavailable(true))
    }}
  />
}
