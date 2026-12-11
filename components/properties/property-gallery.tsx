'use client'

import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import type { PropertyImage } from '@/lib/properties'
import { cn } from '@/lib/utils'

type PropertyGalleryProps = {
  images: PropertyImage[]
  title: string
}

const controlClass =
  'inline-flex size-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const activeImage = images[activeIndex]
  const total = images.length

  function showOffset(offset: number) {
    setActiveIndex((index) => (index + offset + total) % total)
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Open image ${activeIndex + 1} of ${total} for ${title} in full screen`}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-medium text-charcoal">
          <Maximize2 aria-hidden="true" className="size-4" />
          View larger
        </span>
      </button>

      {total > 1 && (
        <ul className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((image, index) => (
            <li key={`${image.src}-${index}`}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1} of ${total}`}
                aria-current={index === activeIndex}
                className={cn(
                  'relative block aspect-[4/3] w-full overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                  index === activeIndex ? 'border-gold' : 'border-transparent hover:border-line',
                )}
              >
                <Image src={image.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} gallery`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-charcoal/95 p-0 text-ivory backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end p-4">
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close gallery" className={controlClass}>
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="relative flex-1">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="100vw"
              className="object-contain p-4 sm:p-10"
            />
          </div>
          <div className="flex items-center justify-center gap-4 p-4">
            <button type="button" onClick={() => showOffset(-1)} aria-label="Previous image" className={controlClass}>
              <ChevronLeft aria-hidden="true" className="size-6" />
            </button>
            <p className="min-w-16 text-center text-sm tabular-nums" aria-live="polite">
              {activeIndex + 1} / {total}
            </p>
            <button type="button" onClick={() => showOffset(1)} aria-label="Next image" className={controlClass}>
              <ChevronRight aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  )
}
