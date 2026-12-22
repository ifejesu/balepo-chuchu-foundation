import type { CSSProperties } from 'react'
import { getPhoto, type PhotoId } from '../data/photos'

type Props = {
  id: PhotoId
  /** Give the frame its proportions here, e.g. "aspect-[4/5]". */
  className?: string
  sizes: string
  /** Only for the photograph at the top of a page. */
  priority?: boolean
  /** Hide from screen readers when the picture repeats or merely accompanies its text. */
  decorative?: boolean
}

const folder = `${import.meta.env.BASE_URL}photos`

export function Photo({ id, className = '', sizes, priority = false, decorative = false }: Props) {
  const photo = getPhoto(id)
  const srcSet = (format: string) => photo.widths.map((w) => `${folder}/${id}-${w}.${format} ${w}w`).join(', ')
  const fallback = photo.widths.find((w) => w >= 1200) ?? photo.widths.at(-1)
  return (
    <div
      className={`photo ${className}`}
      style={{ backgroundColor: photo.tone, '--focus': photo.focus, ...(photo.focusMobile && { '--focus-mobile': photo.focusMobile }) } as CSSProperties}
    >
      <picture>
        <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
        <img
          src={`${folder}/${id}-${fallback}.webp`}
          alt={decorative ? '' : photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
        />
      </picture>
    </div>
  )
}
