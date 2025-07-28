
'use server';
/**
 * @fileOverview An AI flow to extract pedagogical content from images.
 *
 * - extractContentFromHtml - A function that handles the content extraction process.
 * - ExtractContentInput - The input type for the extractContentFromHtml function.
 * - ExtractedContentOutput - The return type for the extractContentFromHtml function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ExtractContentInputSchema = z.object({
  photoDataUris: z.array(z.string().describe(
      "A photo of a pedagogical progression sheet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  )),
  level: z.string().describe("The class level for which to extract content, e.g., '6ème'."),
});
export type ExtractContentInput = z.infer<typeof ExtractContentInputSchema>;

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
}).describe("An object containing consolidated lists of all lessons for each subject across all sequences found in the document.");


const CompetenceSchema = z.object({
    competenceAttendue: z.string().describe("The expected skill for the sequence."),
    familleDeSituations: z.string().describe("The family of situations for the sequence.").optional(),
});

const SequenceDataSchema = z.record(
    z.string().regex(/^sequence\d+$/),
    CompetenceSchema
).describe("An object where keys are 'sequence1', 'sequence2', etc., containing the main competencies for each.");


const ExtractedContentOutputSchema = z.object({
  [z.string().describe("The class level, e.g., '6ème'")]: z.object({
    sequences: SequenceDataSchema,
    lessons: LessonsSchema,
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
        You are an expert assistant for a teacher. Your task is to meticulously analyze the provided images of a pedagogical progression sheet for the French language curriculum for the specified class level: '${input.level}'.
        The images contain tables that structure the pedagogical plan for multiple sequences ('SÉQUENCE DIDACTIQUE Nº1', 'SÉQUENCE DIDACTIQUE Nº2', etc.).

        Your goal is to extract two main categories of information from ALL sequences present across ALL images:

        1.  **For EACH sequence, extract the "COMPÉTENCE ATTENDUE" and the "FAMILLE DE SITUATIONS".**
            - The "FAMILLE DE SITUATIONS" might not be present for all sequences, in which case you can omit it.
            - Populate the 'sequences' object with keys 'sequence1', 'sequence2', etc.

        2.  **Create A SINGLE, consolidated list of all unique lessons for the entire year for each subject category.** To do this, you must look through all the tables in all images and collect all the different lesson titles for each subject.
            The subjects are found as column headers in the tables. The mapping is as follows:
            - 'Exemples de situations' maps to 'situation'.
            - 'Lecture méthodique' maps to 'lectureMethodique'.
            - 'Lecture suivie' maps to 'lectureSuivie'.
            - 'Grammaire' maps to 'grammaire'.
            - 'Conjugaison' maps to 'conjugaison'.
            - 'Orthographe' maps to 'orthographe'.
            - 'Vocabulaire' maps to 'vocabulaire'.
            - 'Oral' maps to 'expressionOrale'.
            - 'Écrit' maps to 'expressionEcrite'.
            - 'Intégration' row maps to 'integration'.
            - 'Évaluation' row maps to 'evaluation'.
            - 'Compte rendu et remédiations' row maps to 'remediation'.

        **IMPORTANT RULES:**
        - Do not include 'X' or empty cells as lesson content. Only extract meaningful text.
        - Clean up the text: remove extra spaces, line breaks, prefixes like "Nº1", and timings like "(1H)". For example, "Lecture méthodique Nº1 (1H)" should become "Lecture méthodique".
        - For 'integration', 'evaluation', and 'remediation', extract the descriptive text from the merged cells in the corresponding rows.
        - The final 'lessons' object should contain arrays of unique strings for each subject, covering the entire document. Do not create duplicates.

        Structure the output as a single JSON object matching the requested output schema.
        The top-level key of the output object must be the class level ('${input.level}').
        
        Here are the images to analyze:
        {{#each photoDataUris}}
        {{media url=this}}
        {{/each}}
      `,
      output: {
        schema: ExtractedContentOutputSchema,
      },
       config: {
        temperature: 0,
        responseMimeType: "application/json",
      }
    });
    
    if (!output) {
      throw new Error("The AI model did not return a valid output.");
    }
    
    return output;
  }
);
