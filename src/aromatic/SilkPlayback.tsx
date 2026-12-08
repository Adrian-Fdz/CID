import { useEffect, useRef, useState } from 'react'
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

export default function SilkPlayback({ playing, onUnavailable }: { playing: boolean; onUnavailable: () => void }) {
  const [compact, setCompact] = useState(() => matchMedia(phone).matches)
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const media = matchMedia(phone)
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!playing) { video.pause(); return }
    if (video.readyState < 2) return
    void video.play().catch(error => { if (error.name !== 'AbortError') onUnavailable() })
  }, [playing, compact, onUnavailable])

  const source = compact ? mobileVideo : desktopVideo

  return <video ref={videoRef} key={source} className="aroma-loop" src={source} muted playsInline loop
    disablePictureInPicture preload="auto" tabIndex={-1}
    onError={onUnavailable}
    onLoadedData={event => {
      const video = event.currentTarget
      video.playbackRate = silkPlaybackRate
      // A browser can decode WebM while dropping the alpha channel.
      if (!hasTransparency(video)) {
        onUnavailable()
        return
      }
      video.classList.add('is-ready')
      if (playing) void video.play().catch(error => { if (error.name !== 'AbortError') onUnavailable() })
    }}
  />
}
