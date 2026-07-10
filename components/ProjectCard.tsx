'use client'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import useSWR from 'swr'
import type { ProjectCardProps } from '@//types/components'
import type { GithubRepository } from '@/types/server'
import { swrFetcher } from '@/lib/utils'
import { GithubRepo } from '@/components/GithubRepo'
import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
interface SWRResponse {
  repository: GithubRepository
}
export function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, imgSrc, url, repo, builtWith } = project
  const { data } = useSWR(repo ? `/api/github?repo=${repo}` : null, swrFetcher)
  const repository: GithubRepository | undefined = data?.repository
  const href = url || repository?.url
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <Card className="md m-2 max-w-[544px] border-0 p-2 shadow-lg ">
      <div className="flex h-full flex-col overflow-hidden rounded-lg border border-transparent">
        <button
          type="button"
          aria-label={`View ${title} image`}
          onClick={() => setIsPreviewOpen(true)}
          className="group relative h-36 w-full cursor-zoom-in overflow-hidden bg-gray-100 dark:bg-gray-800 lg:h-60"
        >
          <Image
            alt=""
            aria-hidden="true"
            src={imgSrc}
            fill
            className="scale-110 object-cover object-center blur-2xl"
          />
          <Image
            alt={title}
            src={imgSrc}
            fill
            className="object-contain object-center transition-transform duration-300 group-hover:scale-105"
          />
        </button>
        {mounted &&
          isPreviewOpen &&
          createPortal(
            <div className="fixed inset-0 z-50 flex items-center justify-center p-8">
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setIsPreviewOpen(false)}
                className="absolute inset-0 bg-black/70"
              />
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setIsPreviewOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-6 w-6"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="relative z-10 h-full max-h-[80vh] w-full max-w-3xl">
                <Image
                  alt={title}
                  src={imgSrc}
                  fill
                  className="object-contain object-center drop-shadow-2xl"
                />
              </div>
            </div>,
            document.body
          )}
        <div className="flex grow flex-col justify-between space-y-6 p-4 md:p-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold leading-8 tracking-tight">
              {href ? (
                <Link href={href} aria-label={`Link to ${title}`}>
                  <span data-umami-event={title || 'project-press'}>{title}</span>
                </Link>
              ) : (
                title
              )}
            </h2>
            <div className="max-w-none space-y-2 text-gray-500 dark:text-gray-400">
              <p>{description || repository?.description}</p>
            </div>
          </div>
          <div>
            <div className="my-2 flex flex-wrap space-x-1.5">
              <span className="shrink-0">Built With:</span>
              {builtWith?.map((tool, index) => {
                return (
                  <span key={index} className="font-semibold text-gray-600 dark:text-gray-300">
                    {tool}
                    {index !== builtWith.length - 1 && ','}
                  </span>
                )
              })}
            </div>

            {repository ? (
              <GithubRepo repo={repository} />
            ) : (
              url && (
                <Link
                  href={url}
                  className="hover:text-primary-600 dark:hover:text-primary-400 text-base font-medium leading-6 text-primary-500"
                  aria-label={`Link to ${title}`}
                >
                  <span data-umami-event="project-learn-more">Learn More &rarr;</span>
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
