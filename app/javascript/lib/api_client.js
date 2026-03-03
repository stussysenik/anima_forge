/**
 * Validated fetch wrapper — fetches JSON and validates against a Zod schema.
 *
 * Usage:
 *   import { CategorySchema } from "../schemas/models";
 *   import { envelopedArray } from "../schemas/api";
 *   const result = await fetchValidated("/api/v1/categories", envelopedArray(CategorySchema));
 */
export async function fetchValidated(url, schema, options = {}) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new ApiError(response.status, errorBody.error || response.statusText, errorBody.details);
  }

  const json = await response.json();
  return schema.parse(json);
}

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}
