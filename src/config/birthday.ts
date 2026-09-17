/**
 * ✦ Mariel's birthday surprise — every personal word lives in this file. ✦
 *
 * Change names, dates, captions, songs and the birthday message here.
 * You never need to open the components to personalize the experience.
 *
 * Photos: src/assets/photos (a large + small copy of each)
 * Songs:  src/assets/audio
 * If you swap a file, update its import path below.
 */
import memory01Large from '../assets/photos/mariel-01-1440.webp'
import memory01Small from '../assets/photos/mariel-01-720.webp'
import memory02Large from '../assets/photos/mariel-02-1440.webp'
import memory02Small from '../assets/photos/mariel-02-720.webp'
import memory03Large from '../assets/photos/mariel-03-1440.webp'
import memory03Small from '../assets/photos/mariel-03-720.webp'
import memory04Large from '../assets/photos/mariel-04-1440.webp'
import memory04Small from '../assets/photos/mariel-04-720.webp'
import happyBirthdaySong from '../assets/audio/happy-birthday-mariel.mp3'
import makeAWishSong from '../assets/audio/make-a-wish.mp3'

export interface Photo {
  /** Large copy (about 1440px on the long edge). */
  src: string
  /** Small copy (half size) used on phones. */
  srcSmall: string
  /** Pixel size of the large copy. */
  width: number
  height: number
  /** Which part of the photo stays visible if it has to be cropped (CSS object-position). */
  focus: string
}

export interface Memory {
  photo: Photo
  /** Describes the photo for screen readers. */
  alt: string
  title: string
  caption: string
  /** Optional. Leave empty ('') to hide it. */
  date: string
  /** Optional small label above the title. Leave empty ('') to hide it. */
  badge: string
}

export interface Song {
  src: string
  /** Shown in the little music player. */
  title: string
  loop: boolean
  /** 0 (silent) to 1 (full volume). */
  volume: number
}

/* ------------------------------------------------------------------ */
/*  The birthday girl                                                  */
/* ------------------------------------------------------------------ */

export const mariel = {
  name: 'Mariel',
  birthday: 'September 18, 2026',
  /** Browser tab title. */
  title: 'For Mariel ✦ A Special Present',
  /** The personal message. Blank lines start a new paragraph. */
  birthdayMessage: `Happy Birthday, Mariel.

Thank you for all the memories,
the laughter,
the chaos,
and all the little moments in between.

I'm really glad you're part of my life.

I hope this next chapter brings you
more happiness,
more adventures,
and more reasons to smile.

Happy Birthday, bestie.`,
  /** Optional sign-off under the message, e.g. '— Your bestie'. Leave empty to hide. */
  signature: '',
}

/* ------------------------------------------------------------------ */
/*  Memory crystals — exactly the four photos, in story order          */
/*  ✏️ Titles & captions are gentle placeholders based on what each     */
/*     photo shows. Replace them with your own words and real dates.   */
/* ------------------------------------------------------------------ */

export const memories: Memory[] = [
  {
    photo: { src: memory01Large, srcSmall: memory01Small, width: 1078, height: 1440, focus: '50% 38%' },
    alt: 'Mariel smiling behind a yellow Minion plush she is hugging in a toy store.',
    title: 'Minion Mode',
    caption: 'Caught mid-hug with a very round, very yellow new friend.',
    date: '',
    badge: '',
  },
  {
    photo: { src: memory02Large, srcSmall: memory02Small, width: 1440, height: 1080, focus: '58% 45%' },
    alt: 'Mariel at a ramen restaurant table, resting her face in her hands with a soft smile.',
    title: 'Ramen Daydreams',
    caption: 'Chin in hands, somewhere between hungry and happy.',
    date: '',
    badge: '',
  },
  {
    photo: { src: memory03Large, srcSmall: memory03Small, width: 1078, height: 1440, focus: '48% 50%' },
    alt: 'Mariel crouching in a shop, holding up two blue slime plush keychains in clear pouches.',
    title: 'Slime Finder',
    caption: 'Of course the little blue slimes found their way to you.',
    date: '',
    badge: '',
  },
  {
    photo: { src: memory04Large, srcSmall: memory04Small, width: 1080, height: 1440, focus: '50% 62%' },
    alt: 'A selfie of Mariel smiling while her friend playfully pretends to bite her head.',
    title: 'A Little Chaos',
    caption: 'Proof that the best moments come with a little chaos.',
    date: '',
    badge: 'A favorite',
  },
]

/* ------------------------------------------------------------------ */
/*  Music                                                               */
/* ------------------------------------------------------------------ */

export const songs = {
  /** Starts when the present is opened. */
  intro: { src: happyBirthdaySong, title: 'Happy Birthday, Mariel', loop: true, volume: 0.9 },
  /** Takes over once the wish is made. */
  wish: { src: makeAWishSong, title: 'Make a Wish', loop: true, volume: 0.85 },
} satisfies Record<string, Song>

/* ------------------------------------------------------------------ */
/*  Every other line of text, scene by scene                           */
/* ------------------------------------------------------------------ */

export const messages = {
  opening: {
    crestTitle: 'A Special Birthday Experience',
    crestSubtitle: 'For Mariel',
    eyebrow: 'A special present has arrived',
    title: 'For Mariel',
    openButton: 'Open your present',
    skipButton: 'Skip intro',
    quote: ["Some gifts aren't just things…", "they're moments, memories, and people."],
  },
  celebration: {
    greeting: 'Happy Birthday,',
    name: 'Mariel!',
    continueButton: 'Continue',
  },
  memories: {
    eyebrow: 'Memory Crystals',
    title: 'A Little Collection of Memories',
    subtitle: 'Four little moments, kept safe in crystal.',
    beginButton: 'Open the first memory',
    label: 'Memory',
    previousButton: 'Previous',
    nextButton: 'Next memory',
    finishButton: 'Continue',
  },
  interlude: {
    first: 'Your story continues…',
    second: "But there's one more thing.",
    continueButton: 'Continue',
  },
  wish: {
    eyebrow: 'One last thing…',
    title: 'Make a wish, Mariel',
    instruction: 'Close your eyes, make a wish, then blow out the candles.',
    wishButton: 'Make your wish',
    wishing: 'Make your wish…',
    made: 'Wish made.',
    continueButton: 'Continue',
    /** Written on the cake. */
    cakeText: 'Mariel',
  },
  final: {
    beforeYouGo: 'Before you go…',
    /** Which memory photo sits beside the message (0 = first photo, 3 = fourth). */
    photoIndex: 3,
    continueButton: 'Continue',
    title: 'Happy Birthday, Mariel',
    subtitle: "Here's to another year.",
    replayButton: 'Replay the surprise',
    rereadButton: 'Read the message again',
  },
  /** The little glowing slime companion. Set name to '' to hide the name tag. */
  mascot: {
    name: 'Rimuru',
    opening: 'Psst… it’s for you!',
    celebration: "Today's adventure is all yours.",
    memories: 'Take your time with each one.',
    wish: 'Go on… make a wish!',
    final: 'Level up complete.',
  },
  /** The five chapters in the little progress indicator. */
  chapters: ['Gift', 'Birthday', 'Memories', 'Wish', 'Message'],
  music: {
    label: 'Music',
    idle: 'Not playing',
    playing: 'Now playing',
    paused: 'Paused',
    blocked: 'Tap play to listen',
    unavailable: 'Unavailable',
  },
}

export const config = { mariel, memories, songs, messages }
