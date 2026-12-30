import type { FC } from 'react'
import type { FeaturedProject } from '../types'
import { ArrowUpRight } from 'lucide-react'
import { memo } from 'react'

interface FeaturedProjectCardProps {
  project: FeaturedProject
  description: string
  featuredLabel: string
  viewProjectLabel: string
  viewFullSizeLabel: string
  isRtl: boolean
  onOpenModal: (image: string, title: string, category: string) => void
}

const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D5C0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]'

export const FeaturedProjectCard: FC<FeaturedProjectCardProps> = memo(
  ({
    project,
    description,
    featuredLabel,
    viewProjectLabel,
    viewFullSizeLabel,
    isRtl,
    onOpenModal,
  }) => {
    const screens = [project.image, ...project.gallery]

    return (
      <article
        className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center mb-16 p-6 md:p-8 rounded-sm accent-border bg-white/[0.02]"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="lg:col-span-3 grid grid-cols-2 gap-3">
          {screens.map((screen, index) => (
            <button
              key={screen}
              type="button"
              onClick={() => onOpenModal(screen, project.title, project.category)}
              className={`overflow-hidden rounded-sm accent-border aspect-[4/3] cursor-zoom-in ${FOCUS_RING} ${index === 0 ? 'col-span-2' : ''}`}
              aria-label={`${viewFullSizeLabel}: ${project.title} (${index + 1}/${screens.length})`}
            >
              <img
                src={screen}
                alt=""
                className="object-cover w-full h-full"
                loading="lazy"
                decoding="async"
                width={1200}
                height={900}
              />
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E5D5C0]/70 mb-4">
            {featuredLabel} · {project.category} · {project.year}
          </p>
          <h3 className="text-3xl md:text-4xl font-serif text-[#E5D5C0] mb-6">{project.title}</h3>
          <p className="text-[#E5D5C0]/80 leading-relaxed mb-6">{description}</p>
          <ul className="flex flex-wrap gap-2 mb-8 list-none p-0">
            {project.tags.map(tag => (
              <li
                key={tag}
                className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-[#E5D5C0]/20 text-[#E5D5C0]/80"
              >
                {tag}
              </li>
            ))}
          </ul>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#E5D5C0] bg-[#E5D5C0] text-[#0A0A0A] text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-transparent hover:text-[#E5D5C0] transition-colors ${FOCUS_RING}`}
            aria-label={`${viewProjectLabel} ${project.title}`}
          >
            {viewProjectLabel}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </article>
    )
  },
)

FeaturedProjectCard.displayName = 'FeaturedProjectCard'
