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
}

const clip = (name: string, width: number, height: number): ClipFile => ({
  src: `${FOLDER}/${name}.mp4`,
  still: `${FOLDER}/${name}.webp`,
  width,
  height,
});

export const CLIPS = {
  hours: clip('hours', 1080, 1080),
  order: clip('order', 1080, 1350),
  quiet: clip('quiet', 1080, 1080),
  steps: clip('steps', 1600, 900),
  /** The story of one message, on a wide screen and on a phone. */
  film: clip('film', 1920, 1080),
  filmTall: clip('night', 900, 1600),
} as const;

export type ClipName = keyof typeof CLIPS;

export const LIGHTS = { wide: `${FOLDER}/ambient.mp4`, tall: `${FOLDER}/ambient-tall.mp4` } as const;
