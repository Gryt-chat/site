import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { PiArrowUp, PiCaretDown } from 'react-icons/pi'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import styles from './Toc.module.css'

interface Item {
  id: string
  title: string
}

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function parse(items: string): Item[] {
  try {
    const list = JSON.parse(items)
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

// The section you're reading is the last heading above 35% of the window.
function readingState(ids: string[]): { active: number; progress: number } {
  const line = Math.max(140, window.innerHeight * 0.35)
  let active = -1
  ids.forEach((id, i) => {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= line) active = i
  })
  const doc = document.documentElement
  const scrollable = doc.scrollHeight - window.innerHeight
  const atEnd = scrollable > 0 && window.scrollY >= scrollable - 2
  if (atEnd) active = ids.length - 1
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
  return { active, progress }
}

export function Toc({ items: raw }: { items: string }) {
  const [items] = useState(() => parse(raw))
  const [active, setActive] = useState(-1)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [marker, setMarker] = useState<{ top: number; height: number } | null>(null)
  const reduced = usePrefersReducedMotion()
  const railRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ids = items.map((item) => item.id)
    let frame = 0
    const update = () => {
      frame = 0
      const state = readingState(ids)
      setActive(state.active)
      setProgress(state.progress)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  const measure = useCallback(() => {
    const link = railRef.current?.querySelectorAll<HTMLElement>('a')[active]
    setMarker(link ? { top: link.offsetTop, height: link.offsetHeight } : null)
  }, [active])

  useIsoLayoutEffect(measure, [measure])

  useEffect(() => {
    const track = railRef.current
    if (!track || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== 'Escape') return
      if (e instanceof PointerEvent && barRef.current?.contains(e.target as Node)) return
      setOpen(false)
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [open])

  const go = useCallback(
    (id: string) => (e: MouseEvent) => {
      const el = document.getElementById(id)
      if (!el) return
      e.preventDefault()
      setOpen(false)
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    },
    [reduced],
  )

  const toTop = () => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    history.replaceState(null, '', window.location.pathname + window.location.search)
  }

  if (items.length === 0) return null
  const current = active >= 0 ? items[active] : null

  const list = (rail: boolean) =>
    items.map((item, i) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          onClick={go(item.id)}
          aria-current={i === active ? 'location' : undefined}
          data-read={i < active ? '' : undefined}
          className={rail ? styles.railLink : styles.sheetLink}
        >
          {item.title}
        </a>
      </li>
    ))

  return (
    <>
      <nav className={styles.rail} aria-label="On this page">
        <div className={styles.railInner}>
          <p className={styles.label}>On this page</p>
          <div ref={railRef} className={styles.track}>
            <span
              aria-hidden
              className={styles.marker}
              data-still={reduced === false ? undefined : ''}
              style={
                marker
                  ? { transform: `translateY(${marker.top}px) scaleY(${marker.height})`, opacity: 1 }
                  : { opacity: 0 }
              }
            />
            <ol className={styles.railList}>{list(true)}</ol>
          </div>
          <button
            type="button"
            className={styles.top}
            onClick={toTop}
            data-shown={active >= 0 ? '' : undefined}
            tabIndex={active >= 0 ? undefined : -1}
            aria-hidden={active >= 0 ? undefined : true}
          >
            <PiArrowUp aria-hidden />
            Back to top
          </button>
        </div>
      </nav>

      <div ref={barRef} className={styles.bar} data-open={open ? '' : undefined}>
        <div className={styles.barBox}>
        <button
          type="button"
          className={styles.barButton}
          aria-expanded={open}
          aria-controls="toc-sheet"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.barText}>
            <span className={styles.barLabel}>{current ? 'Reading' : 'On this page'}</span>
            <span className={styles.barTitle}>{current ? current.title : `${items.length} sections`}</span>
          </span>
          {current && (
            <span className={styles.barCount}>
              {active + 1}/{items.length}
            </span>
          )}
          <PiCaretDown aria-hidden className={styles.caret} />
        </button>
        <span aria-hidden className={styles.progress} style={{ transform: `scaleX(${progress})` }} />
        </div>
        <nav id="toc-sheet" className={styles.sheet} aria-label="On this page" hidden={!open}>
          {active >= 0 && (
            <button type="button" className={styles.sheetTop} onClick={toTop}>
              <PiArrowUp aria-hidden />
              Back to top
            </button>
          )}
          <ol className={styles.sheetList}>{list(false)}</ol>
        </nav>
      </div>
    </>
  )
}
