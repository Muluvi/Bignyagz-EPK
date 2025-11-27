import data from './placeholder-images.json';
import type { StaticImageData } from 'next/image';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string | StaticImageData;
  imageHint: string;
  width?: number;
  height?: number;
};

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;
