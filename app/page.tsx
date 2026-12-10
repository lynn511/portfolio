import content from '@/content/content.json'
import About from '@/components/About'
import Blog from '@/components/Blog'
import Contributions, {
  type Publication,
  type PressItem,
  isPublicationStatus,
  isImageFit,
  isImageBackground,
} from '@/components/Contributions'
import Education from '@/components/Education'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Nav from '@/components/Nav'
import Reveal from '@/components/ScrollReveal'
import Work from '@/components/Work'
import Workshops from '@/components/Workshops'

export default function Home() {
  const { personal, socials, projects, blogs, workshops, publications, press, skills, experience, education } =
    content

  function validateImage<T extends { title: string; imageFit?: string; imageBackground?: string }>(c: T) {
    if (c.imageFit !== undefined && !isImageFit(c.imageFit)) {
      throw new Error(`Invalid imageFit "${c.imageFit}" for "${c.title}"`)
    }
    if (c.imageBackground !== undefined && !isImageBackground(c.imageBackground)) {
      throw new Error(`Invalid imageBackground "${c.imageBackground}" for "${c.title}"`)
    }
    return { imageFit: c.imageFit, imageBackground: c.imageBackground }
  }

  const validatedPublications: Publication[] = publications.map((p) => {
    if (!isPublicationStatus(p.status)) {
      throw new Error(`Invalid publication status "${p.status}" for "${p.title}"`)
    }
    return { ...p, status: p.status, ...validateImage(p) }
  })

  const validatedPress: PressItem[] = press.map((c) => ({ ...c, ...validateImage(c) }))

  return (
    <>
      <Nav />

      <main>
        <Hero name={personal.displayName} role={personal.role} />

        <Marquee />

        <Reveal className="bg-ink">
          <About
            bio={personal.bio}
            role={personal.role}
            displayName={personal.displayName}
            profileImage={personal.profileImage}
            skills={skills}
            socials={socials}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Experience experience={experience} />
        </Reveal>

        <Reveal delay={0.1} className="bg-ink">
          <Education education={education} />
        </Reveal>

        <Reveal delay={0.1}>
          <Work projects={projects} />
        </Reveal>

        <Reveal delay={0.1} className="bg-ink">
          <Workshops workshops={workshops} />
        </Reveal>

        <Reveal delay={0.1}>
          <Blog posts={blogs} />
        </Reveal>

        <Reveal delay={0.1} className="bg-ink">
          <Contributions
            publications={validatedPublications}
            press={validatedPress}
            highlightAuthor={personal.fullName}
          />
        </Reveal>
      </main>

      <Footer displayName={personal.displayName} socials={socials} />
    </>
  )
}
