import type { PhotoId } from './photos'

/**
 * Internal record of where each photograph came from. Not shown on the site.
 *
 * All are from Pexels, under the Pexels Licence (https://www.pexels.com/license/): free for
 * commercial use, may be edited, credit appreciated but not required. The licence does not allow
 * implying that the people pictured endorse the foundation, or showing them in a bad light, so
 * never caption these as beneficiaries, volunteers, staff or people living with a condition.
 */
export const credits: Record<PhotoId, { photographer: string; page: string }> = {
  hero: { photographer: 'Zeal Creative Studios', page: 'https://www.pexels.com/photo/portrait-of-man-in-nature-accra-ghana-33762919/' },
  introPortrait: { photographer: 'Samuel Moses', page: 'https://www.pexels.com/photo/young-man-wearing-glasses-and-cap-in-abuja-30663382/' },
  introMoment: { photographer: 'Aliyu jooney', page: 'https://www.pexels.com/photo/three-friends-laughing-outdoors-during-day-31834064/' },
  pillarAwareness: { photographer: 'Khaya Motsa', page: 'https://www.pexels.com/photo/group-of-friends-socializing-outdoors-in-manzini-39846315/' },
  pillarBoys: { photographer: 'Any Lane', page: 'https://www.pexels.com/photo/black-father-talking-to-unrecognizable-son-near-fence-in-countryside-5727779/' },
  pillarSkills: { photographer: 'Monstera Production', page: 'https://www.pexels.com/photo/people-looking-at-papers-9430878/' },
  pillarSpaces: { photographer: 'PICHA', page: 'https://www.pexels.com/photo/three-happy-friends-embracing-6211208/' },
  pillarFilm: { photographer: 'Paul Uchechukwu', page: 'https://www.pexels.com/photo/cinematic-filmmaker-recording-behind-the-scenes-40680178/' },
  interlude: { photographer: 'Kenechukwu Emmanuel', page: 'https://www.pexels.com/photo/youth-playing-football-in-nigeria-at-sunset-30449603/' },
  projectWeight: { photographer: 'Sahfy lenz', page: 'https://www.pexels.com/photo/dramatic-portrait-of-man-in-shadow-lighting-33857897/' },
  projectThreads: { photographer: 'Isihak Ssembalirwa', page: 'https://www.pexels.com/photo/tailor-sewing-with-machine-in-kampala-workshop-41123123/' },
  projectSolar: { photographer: 'Harriet', page: 'https://www.pexels.com/photo/a-woman-holding-a-mirror-7818818/' },
  invitation: { photographer: 'Hashtag Melvin', page: 'https://www.pexels.com/photo/woman-covering-the-sunlight-4982473/' },
  aboutHero: { photographer: 'Edmond Dantès', page: 'https://www.pexels.com/photo/man-and-woman-hugging-each-other-8556399/' },
  serve: { photographer: 'Teddy tavan', page: 'https://www.pexels.com/photo/smiling-woman-1685955/' },
  involvedHero: { photographer: 'Kindel Media', page: 'https://www.pexels.com/photo/two-women-and-a-man-laughing-together-7148409/' },
}
