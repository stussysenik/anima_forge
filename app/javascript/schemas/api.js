import { z } from "zod";

// API envelope wrapper — all JSON API responses follow this structure

export const ApiEnvelopeSchema = (dataSchema) =>
  z.object({
    data: dataSchema,
    meta: z
      .object({
        total: z.number().int().optional(),
        page: z.number().int().optional(),
        per_page: z.number().int().optional(),
      })
      .optional(),
  });

export const ApiErrorSchema = z.object({
  error: z.string(),
  status: z.number().int(),
  details: z.record(z.array(z.string())).optional(),
});

// Convenience: wrap a schema in the standard envelope
export function enveloped(schema) {
  return ApiEnvelopeSchema(schema);
}

export function envelopedArray(schema) {
  return ApiEnvelopeSchema(z.array(schema));
}
