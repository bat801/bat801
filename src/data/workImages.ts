import type { ImageMetadata } from 'astro';
import argusField from '../assets/work/argus-field.jpg';
import argusModel from '../assets/work/argus-model.jpg';
import argusUi from '../assets/work/argus-ui.jpg';
import blzUi from '../assets/work/blz-ui.jpg';
import cellhunterDetection from '../assets/work/cellhunter-detection.jpg';
import cellhunterUi from '../assets/work/cellhunter-ui.jpg';
import ttsUi from '../assets/work/tts-ui.jpg';
import ufaAirUi from '../assets/work/ufa-air-ui.jpg';

// Content entries reference images by id so that alt text and captions stay in the
// locale-aware content collections. This map owns the actual files.
export const workImages: Record<string, ImageMetadata> = {
  'argus-ui': argusUi,
  'argus-field': argusField,
  'argus-model': argusModel,
  'ufa-air-ui': ufaAirUi,
  'cellhunter-ui': cellhunterUi,
  'cellhunter-detection': cellhunterDetection,
  'tts-ui': ttsUi,
  'blz-ui': blzUi,
};
