import manifest from './photo-manifest.json'

/**
 * Every photograph on the site. To replace one: put the new file in /photos-src using the same
 * name as its id (e.g. hero.jpg), run `npm run photos`, then update the alt text here and the
 * source in photo-credits.ts.
 *
 * `focus` is the point kept in view when the picture is cropped (CSS object-position).
 */
export const photos = {
  hero: { alt: 'A young man standing among trees, looking into the distance', focus: '100% 22%', focusMobile: '64% 30%' },
  introPortrait: { alt: 'A young man in glasses and a cap, looking up in soft evening light', focus: '50% 30%' },
  introMoment: { alt: 'Three young men laughing together outdoors', focus: '45% 40%' },
  pillarAwareness: { alt: 'A young woman with braids in conversation with a group outdoors', focus: '55% 40%' },
  pillarBoys: { alt: 'An older man and a younger man talking as they lean on a wooden fence', focus: '52% 50%' },
  pillarSkills: { alt: 'Three young people working over drawings at a table', focus: '42% 50%' },
  pillarSpaces: { alt: 'Three friends holding each other close, smiling, among small lights', focus: '14% 50%' },
  pillarFilm: { alt: 'A filmmaker in a red cap watching a camera monitor in a dim room', focus: '50% 60%' },
  interlude: { alt: 'Young men playing football on a red earth pitch in warm, hazy light', focus: '50% 86%', focusMobile: '62% 100%' },
  projectWeight: { alt: 'A young man deep in thought, his face crossed by light and shadow', focus: '88% 40%' },
  projectThreads: { alt: 'A young tailor bent over a sewing machine in his workshop', focus: '45% 40%' },
  projectSolar: { alt: 'A face reflected in a hand mirror, crossed by lines of sunlight', focus: '55% 50%' },
  invitation: { alt: 'A woman smiling and shading her eyes from the sun', focus: '50% 35%' },
  aboutHero: { alt: 'Two friends embracing on a park walkway while others talk nearby', focus: '30% 30%', focusMobile: '25% 30%' },
  serve: { alt: 'A young woman smiling over her shoulder in a field of tall grass', focus: '55% 30%' },
  involvedHero: { alt: 'Two friends laughing together in warm sunlight', focus: '55% 40%' },
} satisfies Record<string, { alt: string; focus: string; focusMobile?: string }>

export type PhotoId = keyof typeof photos

type Entry = { width: number; height: number; widths: number[]; tone: string }

export function getPhoto(id: PhotoId) {
  const details: { alt: string; focus: string; focusMobile?: string } = photos[id]
  return { ...details, ...(manifest as Record<PhotoId, Entry>)[id] }
}
