import type { SlideDef } from '../lib/slide';
import { ethicsSlide, referencesSlide, rolesSlide, verdictSlide } from './closing';
import { backgroundSlide, questionSlide, titleSlide } from './intro';
import { designSlide, extensionSlide, hypothesesSlide, platformsSlide, replicationSlide, sizeListSlide, weaknessesSlide } from './results';

/** Title + 12 content slides + references. */
export const slides: SlideDef[] = [
  titleSlide, questionSlide, backgroundSlide,
  hypothesesSlide, designSlide, replicationSlide, sizeListSlide,
  platformsSlide, extensionSlide, weaknessesSlide,
  ethicsSlide, verdictSlide, rolesSlide, referencesSlide,
];
