/**
 * The page's motion clips. They have no sound. Each one has a still picture
 * that stands in its place before and after it plays; the lights behind the
 * headline have none, because the page's own glow is under them.
 *
 * The files are kept by browsers for a year (see next.config.ts), so a changed
 * clip needs a new folder name: v2, v3 and so on. The clips are made in the
 * private repository okai-bot, folder `animations/`.
 */
const FOLDER = '/clips/v1';

export interface ClipFile {
  src: string;
  still: string;
  width: number;
  height: number;
  /** A clip that goes round and round starts at the second its still picture shows. */
  loopFrom?: number;
}

const clip = (name: string, width: number, height: number): ClipFile => ({
  src: `${FOLDER}/${name}.mp4`,
  still: `${FOLDER}/${name}.webp`,
  width,
  height,
});

export const CLIPS = {
  /** The day's clock beside the headline. No words, so it serves both languages. */
  clock: { ...clip('clock', 840, 840), loopFrom: 13.27 },
  order: clip('order', 1080, 1350),
  quiet: clip('quiet', 1080, 1080),
  /** How to start, on a wide screen and on a phone. */
  steps: clip('steps', 1600, 900),
  stepsTall: clip('steps-tall', 1080, 1540),
  /** The story of one message, on a wide screen and on a phone. */
  film: clip('film', 1920, 1080),
  filmTall: clip('night', 900, 1600),
} satisfies Record<string, ClipFile>;

export type ClipName = keyof typeof CLIPS;

export const LIGHTS = { wide: `${FOLDER}/ambient.mp4`, tall: `${FOLDER}/ambient-tall.mp4` } as const;
