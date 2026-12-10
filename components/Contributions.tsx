import Image from 'next/image'
import type { FC, ReactNode } from 'react'
import SectionHeader from './SectionHeading'
import Reveal from './ScrollReveal'

type ImageFit = 'cover' | 'contain'
type ImageBackground = 'light' | 'dark'

export interface Publication {
  title: string
  authors: string[]
  description?: string
  venue: string
  shortVenue: string
  year: number
  status: 'Published' | 'Accepted' | 'Under Review'
  link?: string
  photo?: string
  imageFit?: ImageFit
  imageBackground?: ImageBackground
}

export interface PressItem {
  title: string
  organizer: string
  description: string
  link?: string
  photo?: string
  imageFit?: ImageFit
  imageBackground?: ImageBackground
}

interface Props {
  publications: Publication[]
  press: PressItem[]
  /** Author name to highlight in publication author lists */
  highlightAuthor: string
}

const PUBLICATION_STATUSES: readonly string[] = ['Published', 'Accepted', 'Under Review']
const IMAGE_FITS: readonly string[] = ['cover', 'contain']
const IMAGE_BACKGROUNDS: readonly string[] = ['light', 'dark']

export function isPublicationStatus(value: string): value is Publication['status'] {
  return PUBLICATION_STATUSES.includes(value)
}

export function isImageFit(value: string): value is ImageFit {
  return IMAGE_FITS.includes(value)
}

export function isImageBackground(value: string): value is ImageBackground {
  return IMAGE_BACKGROUNDS.includes(value)
}

function Badge({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      className={`text-[10px] font-heading font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-[3px] ${
        accent ? 'bg-green text-ink' : 'bg-white/10 text-paper'
      }`}
    >
      {children}
    </span>
  )
}

function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[11px] font-heading font-semibold uppercase tracking-[0.16em] text-paper/70 mb-4">
      {children}
    </h3>
  )
}

interface RowProps {
  title: string
  tag: string
  photo?: string
  imageFit?: ImageFit
  imageBackground?: ImageBackground
  accentBorder: boolean
  badges: ReactNode
  eyebrow: string
  body: ReactNode
  link?: string
  linkLabel: string
}

function Row({ title, tag, photo, imageFit, imageBackground, accentBorder, badges, eyebrow, body, link, linkLabel }: RowProps) {
  return (
    <article className={`group relative flex flex-col sm:flex-row bg-transparent hover:bg-white/5 transition-colors duration-300 ${accentBorder ? 'border-l-4 border-l-[#00C24A]' : ''}`}>
      {/* Hover green bar — only for entries without the accent border */}
      {!accentBorder && (
        <div className="absolute top-0 left-0 w-[3px] h-full bg-green origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400 ease-brand" />
      )}

      {/* Image */}
      {photo && (
        <div
          className={`relative w-full sm:w-[260px] flex-shrink-0 h-[200px] sm:h-auto overflow-hidden ${
            imageFit === 'contain'
              ? imageBackground === 'dark'
                ? 'bg-ink p-6'
                : 'bg-white p-6'
              : ''
          }`}
        >
          <Image
            src={photo}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, 260px"
            className={`motion-safe:group-hover:scale-[1.04] motion-safe:transition-transform duration-500 ease-brand ${
              imageFit === 'contain' ? 'object-contain' : 'object-cover'
            }`}
          />
          <span className="absolute bottom-2 right-2 text-[10px] font-heading font-semibold uppercase tracking-[0.1em] bg-black/60 text-paper px-2 py-1 rounded-[3px]">
            {tag}
          </span>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 p-7 flex flex-col justify-center">
        <div className="flex flex-wrap justify-end gap-2 mb-4">{badges}</div>

        <p className="text-[10px] font-heading font-semibold uppercase tracking-[0.14em] text-green mb-2">
          {eyebrow}
        </p>

        <h4 className="font-heading font-semibold text-[clamp(18px,2vw,24px)] tracking-[-0.02em] leading-snug text-paper mb-4">
          {title}
        </h4>

        <div className="text-[13px] text-faint leading-[1.75] max-w-[540px] mb-6">{body}</div>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="green-sweep text-[12px] font-heading font-semibold text-green hover:text-paper transition-colors duration-200 inline-flex items-center gap-1.5 w-fit focus-ring"
          >
            {linkLabel}
            <span>↗</span>
          </a>
        )}
      </div>
    </article>
  )
}

function AuthorList({ authors, highlight }: { authors: string[]; highlight: string }) {
  return (
    <p>
      {authors.map((a, i) => (
        <span key={a}>
          {a === highlight ? <strong className="font-semibold text-paper">{a}</strong> : a}
          {i < authors.length - 1 && ', '}
        </span>
      ))}
    </p>
  )
}

const Contributions: FC<Props> = ({ publications, press, highlightAuthor }) => {
  return (
    <section id="contributions" className="py-24 px-6 bg-ink border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeader
            eyebrow="Impact"
            heading="Contributions"
            sub="Research, press, and public impact."
            variant="dark"
          />
        </Reveal>

        <GroupLabel>Publications</GroupLabel>
        <div className="flex flex-col divide-y divide-white/10 border-y border-white/10 mb-14">
          {publications.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <Row
                title={p.title}
                tag={p.shortVenue}
                photo={p.photo}
                imageFit={p.imageFit}
                imageBackground={p.imageBackground}
                accentBorder
                badges={
                  <>
                    <Badge>Research Paper</Badge>
                    <Badge accent>{p.status}</Badge>
                  </>
                }
                eyebrow={`${p.venue}, ${p.year}`}
                body={
                  <>
                    <AuthorList authors={p.authors} highlight={highlightAuthor} />
                    {p.description && <p className="mt-2">{p.description}</p>}
                  </>
                }
                link={p.link}
                linkLabel="Read the paper"
              />
            </Reveal>
          ))}
        </div>

        <GroupLabel>Press</GroupLabel>
        <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
          {press.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <Row
                title={c.title}
                tag={c.organizer}
                photo={c.photo}
                imageFit={c.imageFit}
                imageBackground={c.imageBackground}
                accentBorder={false}
                badges={<Badge>Press Feature</Badge>}
                eyebrow={c.organizer}
                body={<p>{c.description}</p>}
                link={c.link}
                linkLabel="Read the article"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contributions
