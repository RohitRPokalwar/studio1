'use server';

import { z } from 'zod';
import { generateRegionSpecificGuidelines } from '@/ai/flows/generate-region-specific-guidelines';

const schema = z.object({
  region: z.string().min(1, 'Region is required.'),
  disasterType: z.string().min(1, 'Disaster type is required.'),
});

export type FormState = {
  message: string;
  guidelines?: string;
};

export async function generateGuidelinesAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedFields = schema.safeParse({
      region: formData.get('region'),
      disasterType: formData.get('disasterType'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Invalid form data. Please check your inputs.',
      };
    }

    const { region, disasterType } = validatedFields.data;

    const result = await generateRegionSpecificGuidelines({
      region,
      disasterType,
    });

    if (result.guidelines) {
      return {
        message: 'success',
        guidelines: result.guidelines,
      };
    } else {
      return {
        message: 'Failed to generate guidelines. Please try again.',
      };
    }
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
    };
  }
}
