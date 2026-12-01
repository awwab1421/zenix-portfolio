'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Project } from './projects';
import SiteHeader from './site-header';

type Props = { project: Project; previous: Project; next: Project; index: number; total: number };

export default function ProjectDetail({ project, previous, next, index, total }: Props) {
  const count = String(index + 1).padStart(2, '0');
  const totalCount = String(total).padStart(2, '0');

  return (
      <main className="project-detail-page project-editorial-page">
        <SiteHeader />
        <div className="project-index-meta">{project.collection.toUpperCase()} / {count} OF {totalCount}</div>

        <section className={`project-detail-heading project-editorial-heading${project.slug === "angelique" ? " project-angelique-heading" : project.slug === "unraveling" ? " project-unraveling-heading" : project.slug === "drive-forever" ? " project-drive-forever-heading" : project.slug === "the-echoes-within" ? " project-echoes-heading" : project.slug === "the-walls-are-way-too-thin" ? " project-walls-heading" : ""}`}>
          <span className="project-detail-kicker">ZENIX — {project.category} — {project.year}</span>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </section>

        <figure className="project-cover-figure">
          <div className="project-cover-image">
            <Image src={project.coverImage} alt={`${project.title} — main poster artwork`} fill priority sizes="(max-width: 900px) 100vw, 92vw" />
          </div>
          <figcaption><span>01 / MAIN POSTER</span><span>{project.title.toUpperCase()} — {project.year}</span></figcaption>
        </figure>

        <section className="project-editorial-info">
          <div className="project-editorial-label">
            <span className="project-detail-kicker">01 — THE IDEA</span>
            <h2>The story<br /><em>within.</em></h2>
          </div>
          <div className="project-editorial-copy">
            <p>{project.overview}</p>
            <p className="project-editorial-context">{project.contextNote}</p>
          </div>
        </section>

        <section className="project-editorial-process">
          <div><span className="project-detail-kicker">02 — THE MAKING</span><h2>From a thought<br /><em>to a frame.</em></h2></div>
          <div className="project-editorial-copy">
            <p>{project.process}</p>
            <p className="project-editorial-context"><strong>My role</strong><br />{project.role}</p>
            <p className="project-editorial-context"><strong>Tools</strong><br />{project.tools?.join(' / ')}</p>
          </div>
        </section>

        {project.galleryImages?.map((image, imageIndex) => (
          <figure className="project-gallery-figure" key={image.src}>
            <div className="project-gallery-image">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 100vw, 72vw" />
            </div>
            <figcaption><span>0{imageIndex + 2} / DETAIL IMAGE</span><span>{image.caption}</span></figcaption>
          </figure>
        ))}

        <nav className="project-detail-nav" aria-label="Project navigation">
          <Link className="project-detail-nav-link previous" href={`/${previous.collection}/${previous.slug}`}>← PREVIOUS PROJECT<span>{previous.title}</span></Link>
          <Link href={`/${project.collection}`}>ALL {project.collection.toUpperCase()} WORK ↗</Link>
          <Link className="project-detail-nav-link next" href={`/${next.collection}/${next.slug}`}>NEXT PROJECT →<span>{next.title}</span></Link>
        </nav>
        <footer className="project-detail-footer"><span>ZENIX — A CREATIVE ALIAS BY NAYEL</span><Link href="/work">CHOOSE AN ARCHIVE ↗</Link></footer>
      </main>
    );
  }

