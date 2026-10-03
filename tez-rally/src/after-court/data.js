// Public editorial content only. Production receipts stay outside this module.
export const afterCourtData = Object.freeze({
  schemaVersion: 1,
  title: 'first impressions',
  series: 'After Court',
  edition: '01',
  createdAt: '2026-10-03',
  standfirst: 'Three tracks. Three imagined courts. A little room between the final point and the drive home.',
  introduction: 'A playlist called first impressions is the starting point for three new AI artworks. The scenes move from open water to a gathering under palms, then into the geometry of a court at night. Stay a little longer. Open a track, take in the image, and let the afternoon settle.',
  playlistUrl: null,
  sourceCheckedAt: '2026-10-03',
  sourceNote: 'Music links open individual Spotify catalog entries.',
  tracks: [
    {
      id: 'memory', number: '01', theme: 'Memory',
      trackTitle: 'Set Adrift On Memory Bliss',
      performingCredits: ['P.M. Dawn'],
      spotifyUrl: 'https://open.spotify.com/track/7vo0ILIm1He4wo30ikYBHh',
      explicit: false,
      artTitle: 'Court, adrift',
      artCaption: 'A concrete court slab meets the Pacific sunset, its painted lines holding a quiet place at the edge of the water.',
      imageAlt: 'An imagined concrete court slab beside the Pacific at sunset, with cobalt and green court markings and a warm horizon.',
      listeningNote: 'After a session, the body settles before the mind does. A rally returns in fragments: a clean contact, a missed step, sunlight across the baseline. This court at the water’s edge gives those fragments room to drift. Listen with the score put away. Keep the sensation of the afternoon, and let its edges soften into something you can carry home.',
    },
    {
      id: 'gathering', number: '02', theme: 'Gathering',
      trackTitle: 'The Show',
      performingCredits: ['Doug E. Fresh', 'Doug E. Fresh & The Get Fresh Crew'],
      spotifyUrl: 'https://open.spotify.com/track/44iLnduItRWVrAy2zELmgx',
      explicit: false,
      artTitle: 'Room under the palms',
      artCaption: 'Three pale arches, palms, and overlapping coral and lime discs turn the court into an open-air stage.',
      imageAlt: 'An imagined court framed by three cream arches and palm trees, with overlapping coral and lime discs above the coast.',
      listeningNote: 'The best part of a game can arrive after the last point: players pull chairs together, somebody starts a story, and a small crowd becomes a room. The palm court turns that ordinary gathering into a stage. Let this selection accompany the conversation. Give each voice some space, then enjoy the energy that builds when everyone finds a place.',
    },
    {
      id: 'confidence', number: '03', theme: 'Confidence',
      trackTitle: 'Tha Shiznit',
      performingCredits: ['Snoop Dogg'],
      spotifyUrl: 'https://open.spotify.com/track/2DhL7DtMmxmqrCUB2NAlLm',
      explicit: true,
      artTitle: 'Hold the angle',
      artCaption: 'A chrome, perforated ball catches the lime court lights beneath a coral moon.',
      imageAlt: 'An imagined chrome perforated ball resting on a night court, with lime lighting, sharp painted lines, and a coral moon.',
      listeningNote: 'Under the lights, the court becomes a few decisive shapes: a line, an angle, a ball waiting for the next move. The chrome ball holds that pause. Confidence can feel like this: settled, alert, ready to move without rushing. Take the same composure into the rest of the evening. A strong finish leaves room for a quieter kind of presence.',
    },
  ],
  closing: 'The lights go out.\nThe feeling stays.',
  closingNote: 'Come back to these three scenes whenever you need a little space after the game.',
  provenance: {
    art: 'Three new AI artworks generated with OpenAI on 3 October 2026. A personal archive of coastal Midjourney images informed the visual brief.',
    scenes: 'All scenes are imagined. They do not depict or identify real courts.',
    writing: 'Original writing. Listening notes are interpretations of the images and the after-game moment.',
    music: 'Artists are credited for the recordings. This editorial does not imply their affiliation or endorsement.',
  },
});

export function getAfterCourtData() {
  // A serializable copy is useful for host-specific JSON routes.
  return JSON.parse(JSON.stringify(afterCourtData));
}
