'use server';

import {
  generateUrduShayari,
  GenerateUrduShayariInput,
  GenerateUrduShayariOutput,
} from '@/ai/flows/generate-urdu-shayari';

export async function getShayariAction(
  input: GenerateUrduShayariInput
): Promise<GenerateUrduShayariOutput> {
  try {
    const shayari = await generateUrduShayari(input);
    return shayari;
  } catch (error) {
    console.error('Error generating shayari:', error);
    throw new Error('Failed to generate shayari. Please try again.');
  }
}
