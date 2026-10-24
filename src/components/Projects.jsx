import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Maximize2, Pause, Play, X } from 'lucide-react'
import { projects } from '../data/projects'
import { codeUi } from '../data/code'
import CodeModal from './CodeModal'
import { useFinePointer } from '../hooks/useMedia'
import { GithubIcon } from './BrandIcons'
import { Reveal, Section, SpotlightCard, Tag } from './ui'

const AUTOPLAY_MS = 4500

function Lightbox({ src, alt, onClose, onPrev, onNext, t }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose, onPrev, onNext])

  const btn =
    'absolute flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25'

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 sm:p-10"
      onClick={onClose}
    >
      <button type="button" onClick={onClose} className={`${btn} right-4 top-4`} aria-label={t.ui.close}>
        <X className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        className={`${btn} left-3 top-1/2 -translate-y-1/2`}
        aria-label={t.ui.prev}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <motion.img
        key={src}
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        src={src}
        alt={alt}
        className="max-h-full max-w-full rounded-xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        className={`${btn} right-3 top-1/2 -translate-y-1/2`}
        aria-label={t.ui.next}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </motion.div>
  )
}

/** Ordinateur portable en 3D : il s'incline avec la souris et fait défiler les captures. */
function Laptop({ src, alt, onZoom, label }) {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 100, damping: 16 })
  const sry = useSpring(ry, { stiffness: 100, damping: 16 })

  const onMove = (e) => {
    if (reduce || !fine) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}>
        {/* Écran */}
        <div className="rounded-t-[1.1rem] bg-[#1c1511] p-[0.55rem] pb-[0.6rem] shadow-2xl shadow-accent/20 ring-1 ring-black/20 sm:p-3">
          <div className="relative aspect-[1365/630] overflow-hidden rounded-md bg-black">
            <AnimatePresence initial={false}>
              <motion.img
                key={src}
                src={src}
                alt={alt}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </AnimatePresence>
            <button
              type="button"
              onClick={onZoom}
              aria-label={label}
              className="group absolute inset-0 cursor-zoom-in"
            >
              <span className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
        {/* Base */}
        <div className="relative mx-auto -mt-px h-3 w-[108%] -translate-x-[3.7%] rounded-b-[1.4rem] bg-gradient-to-b from-[#d6cabd] to-[#9c8e80] shadow-lg">
          <span className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-lg bg-[#7d6f62]/70" />
        </div>
      </motion.div>
    </div>
  )
}

/** Téléphone, placé à côté de l'ordinateur : n'apparaît que si tu ajoutes des captures mobiles dans site.js. */
function Phone({ shots, index }) {
  const src = shots[index % shots.length]
  return (
    <div className="w-[22%] min-w-[5.25rem] max-w-[9.5rem] shrink-0">
      <div className="float rounded-[1.6rem] bg-[#1c1511] p-[0.35rem] shadow-2xl shadow-black/30 ring-1 ring-black/20">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[1.25rem] bg-black">
          <AnimatePresence initial={false}>
            <motion.img
              key={src}
              src={src}
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </AnimatePresence>
          <span className="absolute left-1/2 top-1.5 h-1.5 w-8 -translate-x-1/2 rounded-full bg-black/80" />
        </div>
      </div>
    </div>
  )
}

/** Projet mobile uniquement : trois téléphones côte à côte, celui du centre est mis en avant. */
function PhoneGallery({ shots, index, onZoom, label }) {
  const n = shots.length
  const offsets = n >= 3 ? [-1, 0, 1] : n === 2 ? [0, 1] : [0]
  return (
    <div className="flex items-end justify-center gap-3 py-2 sm:gap-6">
      {offsets.map((o) => {
        const i = (index + o + n) % n
        const center = o === 0 || n < 3
        return (
          <button
            key={`${i}-${o}`}
            type="button"
            onClick={center ? onZoom : undefined}
            aria-label={center ? label : undefined}
            tabIndex={center ? 0 : -1}
            className={`w-[30%] max-w-[11.5rem] shrink-0 transition duration-500 ${
              center ? 'cursor-zoom-in' : 'scale-90 cursor-default opacity-60'
            }`}
          >
            <div className={`rounded-[1.8rem] bg-[#1c1511] p-[0.4rem] shadow-2xl ring-1 ring-black/20 ${center ? 'shadow-accent/25' : 'shadow-black/20'}`}>
              <div className="relative aspect-[9/19] overflow-hidden rounded-[1.4rem] bg-black">
                <img src={shots[i]} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
                <span className="absolute left-1/2 top-1.5 h-1.5 w-8 -translate-x-1/2 rounded-full bg-black/80" />
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

/** Diaporama d'un projet : ordinateur (+ téléphone) ou, s'il n'y a que des captures mobiles, trois téléphones. */
function Showcase({ t, shots, mobileShots, captions }) {
  const reduce = useReducedMotion()
  const boxRef = useRef(null)
  const inView = useInView(boxRef, { margin: '-15% 0px' })
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const phoneOnly = shots.length === 0
  const list = phoneOnly ? mobileShots : shots
  const count = list.length
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])
  const close = useCallback(() => setZoom(false), [])

  // Diaporama automatique : en pause au survol, quand l'image est agrandie, hors écran ou si le visiteur le demande
  const playing = !reduce && !userPaused && !hovered && !zoom && inView && count > 1
  useEffect(() => {
    if (!playing) return
    const id = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [playing, next, index])

  const btn =
    'flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent'

  return (
    <div ref={boxRef} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
      {phoneOnly ? (
        <PhoneGallery shots={mobileShots} index={index} onZoom={() => setZoom(true)} label={t.ui.zoom} />
      ) : (
        <div className="flex items-end gap-3 pb-3 sm:gap-5">
          <div className="min-w-0 flex-1">
            <Laptop src={shots[index]} alt={captions[index] ?? ''} onZoom={() => setZoom(true)} label={t.ui.zoom} />
          </div>
          {mobileShots.length > 0 && <Phone shots={mobileShots} index={index} />}
        </div>
      )}

      <div className="mt-3 flex items-start gap-3">
        <p className="min-h-[3rem] flex-1 text-sm leading-relaxed text-muted" aria-live="polite">
          <span className="font-semibold text-accent">
            {index + 1}/{count}
          </span>
          {captions[index] ? <> — {captions[index]}</> : null}
        </p>
        {count > 1 && (
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={prev} aria-label={t.ui.prev} className={btn}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={next} aria-label={t.ui.next} className={btn}>
              <ChevronRight className="h-4 w-4" />
            </button>
            {!reduce && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? t.ui.play : t.ui.pause}
                title={userPaused ? t.ui.play : t.ui.pause}
                className={btn}
              >
                {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
          </div>
        )}
      </div>

      {count > 1 && (
        <ul className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(count, 7)}, minmax(0, 1fr))` }}>
          {list.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}/${count}`}
                aria-current={i === index}
                className={`relative block w-full overflow-hidden rounded-lg border-2 transition ${
                  i === index ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className={`w-full object-cover object-top ${phoneOnly ? 'aspect-[9/16]' : 'aspect-[16/10]'}`}
                  loading="lazy"
                />
                {i === index && playing && (
                  <motion.span
                    key={`bar-${index}`}
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent-2"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {zoom && (
          <Lightbox src={list[index]} alt={captions[index] ?? ''} onClose={close} onPrev={prev} onNext={next} t={t} />
        )}
      </AnimatePresence>
    </div>
  )
}

/** Rangée d'onglets avec miniatures : un onglet par projet. Affichée seulement s'il y a plusieurs projets. */
function ProjectTabs({ items, activeId, onSelect, label }) {
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const i = items.findIndex((p) => p.id === activeId)
    const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length
    onSelect(items[j].id)
  }
  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKey}
      className="-mx-5 mb-8 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
    >
      {items.map((p) => {
        const on = p.id === activeId
        return (
          <button
            key={p.id}
            role="tab"
            id={`tab-${p.id}`}
            aria-selected={on}
            aria-controls={`panel-${p.id}`}
            tabIndex={on ? 0 : -1}
            type="button"
            onClick={() => onSelect(p.id)}
            className={`relative flex shrink-0 items-center gap-3 rounded-2xl border p-2 pr-5 text-left transition ${
              on ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent/60'
            }`}
          >
            <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-[#1c1511]">
              {p.thumb ? (
                <img src={p.thumb} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
              ) : (
                <Code2 className="m-auto mt-3.5 h-5 w-5 text-[#f3c78f]" />
              )}
            </span>
            <span>
              <span className={`block font-display text-base font-semibold leading-tight ${on ? 'text-accent' : ''}`}>
                {p.name}
              </span>
              {p.kind && <span className="block text-xs text-muted">{p.kind}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/** Vitrine complète d'un projet. */
function ProjectView({ project, f, t, lang }) {
  const [codeOpen, setCodeOpen] = useState(false)
  const closeCode = useCallback(() => setCodeOpen(false), [])
  const shots = project.shots ?? []
  const mobileShots = project.mobileShots ?? []
  const hasMedia = shots.length + mobileShots.length > 0
  const links = project.links ?? {}
  const next = f.next ?? []

  return (
    <article
      role="tabpanel"
      id={`panel-${project.id}`}
      aria-labelledby={`tab-${project.id}`}
      className="rounded-[2rem] border border-line bg-surface p-6 shadow-xl shadow-accent/5 sm:p-10"
    >
      <p className="inline-block rounded-full bg-gradient-to-r from-accent to-accent-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-on-accent">
        {f.badge}
      </p>
      <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{f.name}</h3>
      <p className="mt-1 text-lg text-muted">{f.subtitle}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {hasMedia && (
          <div className="lg:col-span-7">
            <Showcase key={project.id} t={t} shots={shots} mobileShots={mobileShots} captions={f.shots ?? []} />
          </div>
        )}

        <div className={hasMedia ? 'lg:col-span-5' : 'lg:col-span-12'}>
          <p className="leading-relaxed text-muted">{f.context}</p>
          {f.role && (
            <p className="mt-4 rounded-2xl bg-accent-soft p-4 text-sm font-medium leading-relaxed text-accent">{f.role}</p>
          )}

          {f.highlights?.length > 0 && (
            <>
              <h4 className="mt-8 font-display text-lg font-semibold">{f.highlightsTitle}</h4>
              <ul className="mt-3 space-y-2.5">
                {f.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-snug">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      <div className={`mt-10 grid gap-8 border-t border-line pt-8 ${next.length ? 'md:grid-cols-2' : ''}`}>
        {next.length > 0 && (
          <div>
            <h4 className="font-display text-lg font-semibold">{f.nextTitle}</h4>
            <ul className="mt-3 space-y-2 text-[0.95rem] text-muted">
              {next.map((item) => (
                <li key={item} className="flex gap-3">
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <ul className="flex flex-wrap gap-2">
            {(f.stack ?? []).map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
          {(project.hasCode || links.github || links.demo) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.hasCode && (
                <button
                  type="button"
                  onClick={() => setCodeOpen(true)}
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition hover:opacity-90"
                >
                  <Code2 className="h-4 w-4" />
                  {(codeUi[lang] ?? codeUi.fr).button}
                </button>
              )}
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
                >
                  <GithubIcon className="h-4 w-4" />
                  {t.projects.featured.github}
                </a>
              )}
              {links.demo && (
                <a
                  href={links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition hover:opacity-90"
                >
                  {t.projects.featured.demo}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>{codeOpen && <CodeModal key="code" lang={lang} onClose={closeCode} />}</AnimatePresence>
    </article>
  )
}

export default function Projects({ t, lang = 'fr' }) {
  const p = t.projects
  const [activeId, setActiveId] = useState(projects[0].id)
  const reduce = useReducedMotion()

  // Les textes d'IntelliRoom viennent de content.js ; ceux des autres projets sont dans data/projects.js
  const textOf = (project) => (project.fromContent ? p.featured : project[lang] ?? project.fr)
  const items = projects.map((project) => ({
    id: project.id,
    name: textOf(project).name,
    kind: textOf(project).kind,
    thumb: project.thumb ?? project.shots?.[0] ?? project.mobileShots?.[0],
  }))
  const active = projects.find((x) => x.id === activeId) ?? projects[0]
  // « En développement » ne répète pas les projets qui ont déjà leur propre vitrine
  const shownNames = new Set(projects.map((x) => textOf(x).name))
  const wip = p.wip.filter((w) => !shownNames.has(w.name))

  return (
    <Section id="projects" eyebrow={p.eyebrow} title={p.title}>
      <Reveal>
        {projects.length > 1 && <ProjectTabs items={items} activeId={active.id} onSelect={setActiveId} label={p.title} />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectView project={active} f={textOf(active)} t={t} lang={lang} />
          </motion.div>
        </AnimatePresence>
      </Reveal>

      {wip.length > 0 && (
      <Reveal className="mt-16">
        <h3 className="font-display text-2xl font-semibold">{p.wipTitle}</h3>
        <p className="mt-1 text-muted">{p.wipIntro}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {wip.map((item) => (
            <SpotlightCard
              key={item.name}
              className="flex flex-col rounded-3xl border border-dashed border-line bg-surface p-6 hover:border-accent/60"
            >
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-display text-xl font-semibold">{item.name}</h4>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                  {p.wipBadge}
                </span>
              </div>
              <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
      )}
    </Section>
  )
}