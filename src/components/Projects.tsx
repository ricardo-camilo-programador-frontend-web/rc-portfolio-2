import type { FC } from 'react'
import type { FeaturedProject, Project, ProjectId } from '../types'
import { lazy, memo, Suspense, useCallback, useState } from 'react'
import { env } from '../constants/env'
import { FeaturedProjectCard } from './FeaturedProjectCard'
import { ProjectCard } from './ProjectCard'

const ImageModal = lazy(() => import('./ImageModal').then(m => ({ default: m.ImageModal })))

interface ProjectsProps {
  title: string
  subtitle: string
  viewAll: string
  viewProject: string
  viewFullSize: string
  projectCategory: string
  featuredLabel: string
  studiesLabel: string
  descriptions: Record<ProjectId, string>
  featuredProject: FeaturedProject
  projects: Array<Project>
  isRtl: boolean
}

export const Projects: FC<ProjectsProps> = memo(
  ({
    title,
    subtitle,
    viewAll,
    viewProject,
    viewFullSize,
    projectCategory,
    featuredLabel,
    studiesLabel,
    descriptions,
    featuredProject,
    projects,
    isRtl,
  }) => {
    const [modalState, setModalState] = useState<{
      isOpen: boolean
      image: string
      title: string
      category: string
    }>({ isOpen: false, image: '', title: '', category: '' })

    const handleOpenModal = useCallback((image: string, title: string, category: string) => {
      setModalState({ isOpen: true, image, title, category })
    }, [])

    const handleCloseModal = useCallback(() => {
      setModalState(prev => ({ ...prev, isOpen: false }))
    }, [])

    const workProjects = projects.filter(project => project.group === 'work')
    const studyProjects = projects.filter(project => project.group === 'study')

    const renderGrid = (items: Array<Project>) => (
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {items.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            description={descriptions[project.id]}
            viewProjectLabel={viewProject}
            viewFullSizeLabel={viewFullSize}
            projectCategoryLabel={projectCategory}
            isRtl={isRtl}
            onOpenModal={handleOpenModal}
          />
        ))}
      </div>
    )

    return (
      <section
        id="work"
        className="py-40 px-6 scroll-mt-20"
        aria-label="Portfolio section"
        style={{ contain: 'layout style paint' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-20" dir={isRtl ? 'rtl' : 'ltr'}>
            <div>
              <h2 className="text-5xl md:text-7xl font-serif">
                {title} <span className="italic opacity-50">{subtitle}</span>
              </h2>
            </div>
            <a
              href={env.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-[#E5D5C0]/80 hover:text-[#E5D5C0] transition-colors"
            >
              {viewAll}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden={true}
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>

          <FeaturedProjectCard
            project={featuredProject}
            description={descriptions[featuredProject.id]}
            featuredLabel={featuredLabel}
            viewProjectLabel={viewProject}
            viewFullSizeLabel={viewFullSize}
            isRtl={isRtl}
            onOpenModal={handleOpenModal}
          />

          {renderGrid(workProjects)}

          {studyProjects.length > 0 && (
            <>
              <h3
                className="mt-24 mb-10 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E5D5C0]/70"
                dir={isRtl ? 'rtl' : 'ltr'}
              >
                {studiesLabel}
              </h3>
              {renderGrid(studyProjects)}
            </>
          )}
        </div>

        <Suspense fallback={null}>
          <ImageModal
            image={modalState.image}
            alt={modalState.title}
            isOpen={modalState.isOpen}
            onClose={handleCloseModal}
            title={modalState.title}
            category={modalState.category}
          />
        </Suspense>
      </section>
    )
  },
)

Projects.displayName = 'Projects'
