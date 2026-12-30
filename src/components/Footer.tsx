import type { FC } from 'react'
import { ChevronUp } from 'lucide-react'
import { memo, useCallback, useRef } from 'react'
import { env } from '../constants/env'
import { useReveal } from '../hooks/use-reveal'
import { Github } from '../icons'

export interface FooterProps {
  footer: {
    rights: string
    links: string
    github: string
    scrollTop: string
  }
}

export const Footer: FC<FooterProps> = memo(({ footer }) => {
  const footerRef = useRef<HTMLElement>(null)

  useReveal(footerRef)

  const currentYear = new Date().getFullYear()

  const scrollToTop = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <footer ref={footerRef} className="reveal py-12 px-6 border-t border-white/5 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* O ano do HTML pré-renderizado é o do build e pode ficar para trás na virada do ano */}
        <div
          className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E5D5C0]/80"
          suppressHydrationWarning
        >
          © {currentYear} Ricardo Camilo. {footer.rights}
        </div>

        <ul className="flex items-center gap-6" aria-label={footer.links}>
          <li>
            <a
              href={env.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E5D5C0]/80 hover:text-[#E5D5C0] transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D5C0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] rounded px-2 py-1"
              aria-label={footer.github}
            >
              <Github size={16} aria-hidden="true" />
              <span className="text-[9px] font-bold uppercase tracking-widest">GitHub</span>
            </a>
          </li>

          <li>
            <button
              type="button"
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-[#E5D5C0]/20 flex items-center justify-center text-[#E5D5C0]/80 hover:text-[#E5D5C0] hover:border-[#E5D5C0] transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D5C0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              aria-label={footer.scrollTop}
            >
              <ChevronUp size={18} aria-hidden="true" />
            </button>
          </li>
        </ul>
      </div>
    </footer>
  )
})

Footer.displayName = 'Footer'
