import { useEffect, useRef, useState } from 'react'

const SLIDE = '/samples/ductal_carcinoma-40x.jpg'
// Where the model cuts its five squares: the short side is resized to 280 and each square is 224 wide (see lib/slide.ts).
const W = 420, H = 280, C = 224
const CROPS = [[0, 0], [W - C, 0], [W - C, H - C], [0, H - C], [(W - C) / 2, (H - C) / 2]]

/** True once the element has been on screen, so its picture plays when it is seen. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [seen])
  return [ref, seen] as const
}

/** The three steps, each with a picture of the real thing: how the patients were split, the five squares and a real heat map. */
export default function Steps() {
  const [ref, seen] = useSeen<HTMLOListElement>()
  return (
    <ol className={`steps${seen ? ' seen' : ''}`} ref={ref}>
      <li>
        <svg className="step-pic" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="81 dots, one for each patient: 52 filled for learning, 12 pale for tuning and 17 hollow for the test">
          <rect width={W} height={H} fill="var(--glass)" />
          {Array.from({ length: 81 }, (_, i) => (
            <circle key={i} cx={36 + (i % 12) * 31.6} cy={44 + Math.floor(i / 12) * 32} r="9.500" className={i < 52 ? 'learn' : i < 64 ? 'tune' : 'test'} style={{ ['--i' as string]: i }} />
          ))}
        </svg>
        <h3>It learned from 52 people</h3>
        <p>
          The model is a neural network: a program that learns from examples. It studied 4,904 images of breast tissue from 52 people,
          each labelled with one of eight tumour types. Another 12 people (pale) helped tune it, and 17 (hollow) were kept for the test.
        </p>
      </li>
      <li>
        <svg className="step-pic" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A slide with the five overlapping squares the model reads">
          <image href={SLIDE} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
          <rect width={W} height={H} className="veil" />
          {CROPS.map(([x, y], i) => <rect key={i} x={x + 4} y={y + 4} width={C - 8} height={C - 8} rx="6" className="crop" style={{ ['--i' as string]: i }} />)}
        </svg>
        <h3>It reads your image in five pieces</h3>
        <p>
          Your image is shrunk and five overlapping squares are cut from it: the middle and the four corners. The model reads each
          square on its own and the five answers are averaged into one.
        </p>
      </li>
      <li>
        <div className="step-pic step-heat" role="img" aria-label="The same slide with the model's real heat map wiped across it">
          <img src={SLIDE} alt="" loading="lazy" />
          <img src="/samples/ductal_carcinoma-40x-heat.webp" alt="" loading="lazy" className="heat" />
          <span />
        </div>
        <h3>It shows what it looked at</h3>
        <p>
          The shading marks the parts of the image that pushed the model towards its answer. Brighter means more influence. This is
          the model's own evidence, not a doctor's marking.
        </p>
      </li>
    </ol>
  )
}
