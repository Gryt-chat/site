import { lazy, Suspense, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { NotFound } from './NotFound'
import { MdChevronLeft } from 'react-icons/md'
import { BarChart, Chip, DotPlot, DumbbellChart, Histogram, PairedBarChart, PieChart, SlopeChart, StackedBarChart, StatTile, Timeline } from '@gryt/ui'
import { getNeighbours, getPost } from '../lib/blog'
import { monthDayYear } from '../lib/formatDate'
import { pageTitle } from '../lib/title'
import { PiArrowSquareOut } from 'react-icons/pi'
import { LightboxImage } from '../components/Lightbox'
import { PostNav } from '../components/PostNav'
import { LatencyBars, LatencyPairs, LatencySpread } from '../components/LatencyChart'
import { VoicePath } from '../components/VoicePath'
import { AudioClip, AudioClips } from '../components/AudioClip'
import { Toc } from '../components/Toc'
import styles from './BlogPost.module.css'
import type { ComponentPropsWithoutRef } from 'react'

// A citation scrolls to its reference on this page and flashes it, rather than opening a tab.
function jumpTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' })
  el.classList.remove(styles.flash)
  void el.offsetWidth
  el.classList.add(styles.flash)
  history.replaceState(null, '', `#${id}`)
}

function MdxLink({ href, ...rest }: ComponentPropsWithoutRef<'a'>) {
  if (href?.startsWith('#')) {
    return <a href={href} {...rest} onClick={(e) => { e.preventDefault(); jumpTo(href.slice(1)) }} />
  }
  if (href?.startsWith('/')) {
    return <Link to={href} {...rest} />
  }
  const { children, ...link } = rest
  return (
    <a href={href} {...link} target="_blank" rel="noreferrer">
      {children}
      <PiArrowSquareOut aria-label="opens in a new tab" className={styles.externalIcon} />
    </a>
  )
}

function MdxImage(props: ComponentPropsWithoutRef<'img'>) {
  return <LightboxImage {...props} />
}

/* Lazily, so mermaid stays out of the main bundle and off every page with no diagram. What
   was in the bundle before GRYT-700 was /why-gryt importing it directly. */
const LazyMermaid = lazy(() =>
  import('../components/Mermaid').then((m) => ({ default: m.Mermaid }))
)

function MermaidWrapper(props: { chart: string }) {
  return (
    <Suspense
      fallback={
        <div style={{ margin: '24px 0', padding: '24px', textAlign: 'center', color: 'var(--text-dim)' }}>
          Loading diagram…
        </div>
      }
    >
      <LazyMermaid {...props} />
    </Suspense>
  )
}

const components = { a: MdxLink, img: MdxImage, Image: MdxImage, Mermaid: MermaidWrapper, LatencyBars, LatencyPairs, LatencySpread, VoicePath, BarChart, PairedBarChart, PieChart, StatTile, DumbbellChart, DotPlot, Histogram, Timeline, SlopeChart, StackedBarChart, AudioClip, AudioClips, Toc }

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPost(slug) : undefined

  useEffect(() => {
    if (post) {
      document.title = pageTitle(post.frontmatter.title)
    }
  }, [post])

  if (!post) return <NotFound />

  const { frontmatter, Component } = post
  const { older, newer } = getNeighbours(post.slug)

  return (
    <main className={styles.page}>
      <Link to="/blog" className={styles.back}>
        <MdChevronLeft size={16} />
        Back to blog
      </Link>

      <header className={styles.header}>
        {frontmatter.image && (
          <LightboxImage
            src={frontmatter.image}
            alt={frontmatter.title}
            className={styles.heroImage}
          />
        )}
        {frontmatter.tags && frontmatter.tags.length > 0 && (
          <div className={styles.tags}>
            {frontmatter.tags.map((tag) => (
              <Chip key={tag} tone="primary">
                {tag}
              </Chip>
            ))}
          </div>
        )}
        <h1 className={styles.title}>{frontmatter.title}</h1>
        {frontmatter.description && (
          <p className={styles.description}>{frontmatter.description}</p>
        )}
        <div className={styles.meta}>
          <span className={styles.author}>{frontmatter.author}</span>
          <span className={styles.dot}>·</span>
          <time dateTime={new Date(frontmatter.date).toISOString()}>
            {monthDayYear(frontmatter.date)}
          </time>
        </div>
      </header>

      <div className={styles.prose}>
        <Suspense fallback={<p>Loading post…</p>}>
          <Component components={components} />
        </Suspense>
      </div>

      <PostNav older={older} newer={newer} />
    </main>
  )
}
