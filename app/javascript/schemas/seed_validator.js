#!/usr/bin/env node

/**
 * CLI tool to validate seed data JSON against Zod schemas.
 *
 * Usage:
 *   node app/javascript/schemas/seed_validator.js < seeds.json
 *   rails db:export_seeds | node app/javascript/schemas/seed_validator.js
 */

import { CategorySchema, RecipeSchema, LearningPathSchema } from "./models.js";
import { z } from "zod";

const SeedDataSchema = z.object({
  categories: z.array(CategorySchema),
  recipes: z.array(RecipeSchema),
  learning_paths: z.array(LearningPathSchema).optional(),
});

async function main() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  const input = Buffer.concat(chunks).toString("utf-8");

  try {
    const data = JSON.parse(input);
    const result = SeedDataSchema.safeParse(data);

    if (result.success) {
      console.log("Seed data is valid!");
      console.log(`  Categories: ${result.data.categories.length}`);
      console.log(`  Recipes: ${result.data.recipes.length}`);
      console.log(
        `  Learning Paths: ${result.data.learning_paths?.length || 0}`
      );
      process.exit(0);
    } else {
      console.error("Seed data validation failed:");
      result.error.issues.forEach((issue) => {
        console.error(`  ${issue.path.join(".")}: ${issue.message}`);
      });
      process.exit(1);
    }
  } catch (e) {
    console.error("Failed to parse JSON:", e.message);
    process.exit(1);
  }
}

main();
