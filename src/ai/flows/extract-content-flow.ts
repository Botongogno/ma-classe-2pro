
'use server';
/**
 * @fileOverview An AI flow to extract pedagogical content from HTML.
 *
 * - extractContentFromHtml - A function that handles the content extraction process.
 * - ExtractContentInput - The input type for the extractContentFromHtml function.
 * - ExtractedContentOutput - The return type for the extractContentFromHtml function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ExtractContentInputSchema = z.object({
  htmlContent: z.string().describe("The full HTML content of a pedagogical progression sheet."),
  level: z.string().describe("The class level for which to extract content, e.g., '5ème'."),
});
export type ExtractContentInput = z.infer<typeof ExtractContentInputSchema>;

const LessonContentSchema = z.object({
    competenceAttendue: z.string().describe("The expected skill for the sequence."),
    familleDeSituations: z.string().describe("The family of situations for the sequence."),
});

const LessonsSchema = z.object({
    situation: z.array(z.string()).optional(),
    lectureMethodique: z.array(z.string()).optional(),
    lectureSuivie: z.array(z.string()).optional(),
    grammaire: z.array(z.string()).optional(),
    conjugaison: z.array(z.string()).optional(),
    orthographe: z.array(z.string()).optional(),
    vocabulaire: z.array(z.string()).optional(),
    expressionOrale: z.array(z.string()).optional(),
    expressionEcrite: z.array(z.string()).optional(),
    integration: z.array(z.string()).optional(),
    evaluation: z.array(z.string()).optional(),
    remediation: z.array(z.string()).optional(),
});

const ExtractedContentOutputSchema = z.object({
  [z.string().describe("The class level, e.g., '5ème'")]: z.object({
    sequences: z.record(
      z.string().regex(/^sequence\d+$/),
      LessonContentSchema
    ).describe("An object where keys are 'sequence1', 'sequence2', etc."),
    lessons: LessonsSchema.describe("An object containing lists of lessons for each subject."),
  })
});
export type ExtractedContentOutput = z.infer<typeof ExtractedContentOutputSchema>;

export async function extractContentFromHtml(input: ExtractContentInput): Promise<ExtractedContentOutput> {
  return extractContentFlow(input);
}

const extractContentFlow = ai.defineFlow(
  {
    name: 'extractContentFlow',
    inputSchema: ExtractContentInputSchema,
    outputSchema: ExtractedContentOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `
        You are an expert assistant for a teacher. Your task is to analyze the provided HTML code of a pedagogical progression sheet for the French language curriculum.
        The HTML contains tables detailing lessons for multiple sequences.
        Extract all the content for the specified class level: ${input.level}.

        You must extract:
        1. For each sequence ('Séquence 1', 'Séquence 2', etc.):
           - The 'COMPÉTENCE ATTENDUE' (expected skill).
           - The 'FAMILLE DE SITUATIONS' (family of situations).
        2. A consolidated list of all lessons for the entire year for each subject category:
           - 'situation'
           - 'lectureMethodique'
           - 'lectureSuivie'
           - 'grammaire'
           - 'conjugaison'
           - 'orthographe'
           - 'vocabulaire'
           - 'expressionOrale'
           - 'expressionEcrite'
           - 'integration'
           - 'evaluation'
           - 'remediation'

        Structure the output as a JSON object matching the requested output schema.
        The top-level key of the output object should be the class level ('${input.level}').
        The 'sequences' object should have keys like 'sequence1', 'sequence2'.
        The 'lessons' object should contain arrays of strings for each subject.
        
        Here is the HTML content to analyze:
        \`\`\`html
        ${input.htmlContent}
        \`\`\`
      `,
      output: {
        schema: ExtractedContentOutputSchema,
      },
    });
    return output!;
  }
);
