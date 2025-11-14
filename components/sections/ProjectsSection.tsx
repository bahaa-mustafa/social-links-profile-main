'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from '@/contexts/LocaleContext'
import type { Project } from '@/types'
import { ExternalLink, Github } from 'lucide-react'

interface ProjectsSectionProps {
  projects: Project[]
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { t, locale } = useLocale()

  const featuredProjects = projects.slice(0, 6)

  return (
    <section id="projects" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t.projects.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            {t.projects.subtitle}
          </p>
          <div className="w-24 h-1 bg-green mx-auto" />
        </div>

        {featuredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No projects available yet.</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 group"
                >
                  {project.image_url && (
                    <div className="relative w-full h-48 overflow-hidden">
                      <Image
                        src={project.image_url}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    {project.tech_stack && project.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech_stack.slice(0, 3).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech_stack.length > 3 && (
                          <span className="px-2 py-1 text-gray-500 dark:text-gray-400 text-xs">
                            +{project.tech_stack.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                    <div className="flex gap-3">
                      {project.project_url && (
                        <Link
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-green hover:text-green-dark transition-colors text-sm font-medium"
                        >
                          <ExternalLink className="w-4 h-4" />
                          {t.projects.liveDemo}
                        </Link>
                      )}
                      {project.github_url && (
                        <Link
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green transition-colors text-sm font-medium"
                        >
                          <Github className="w-4 h-4" />
                          {t.projects.github}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {projects.length > 6 && (
              <div className="text-center">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green text-gray-900 rounded-lg font-semibold hover:bg-green-dark transition-all transform hover:scale-105 shadow-lg"
                >
                  {t.projects.viewAll}
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

