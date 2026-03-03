import { z } from "zod";

// --- Parameter Definition (discriminated union on param_type) ---

const BaseParameter = z.object({
  name: z.string(),
  label: z.string(),
  position: z.number().int().positive().optional(),
  unit: z.string().optional().nullable(),
});

const RangeParameter = BaseParameter.extend({
  param_type: z.literal("range"),
  default_value: z.string(),
  min_value: z.number(),
  max_value: z.number(),
  step: z.number(),
});

const SelectParameter = BaseParameter.extend({
  param_type: z.literal("select"),
  default_value: z.string(),
  options: z.object({
    choices: z.array(z.string()).min(1),
  }),
});

const ColorParameter = BaseParameter.extend({
  param_type: z.literal("color"),
  default_value: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

const ToggleParameter = BaseParameter.extend({
  param_type: z.literal("toggle"),
  default_value: z.enum(["true", "false"]),
});

const NumberParameter = BaseParameter.extend({
  param_type: z.literal("number"),
  default_value: z.string(),
  min_value: z.number().optional().nullable(),
  max_value: z.number().optional().nullable(),
  step: z.number().optional().nullable(),
});

export const ParameterDefinitionSchema = z.discriminatedUnion("param_type", [
  RangeParameter,
  SelectParameter,
  ColorParameter,
  ToggleParameter,
  NumberParameter,
]);

// --- Code Example ---

export const CodeExampleSchema = z.object({
  id: z.number().int().positive(),
  language: z.enum(["javascript", "wgsl", "zig", "lua", "ruby"]),
  label: z.string(),
  position: z.number().int().positive(),
  source_code: z.string(),
  explanation: z.string().optional().nullable(),
  runnable: z.boolean(),
  runtime: z.enum(["browser", "wasm", "lua_vm", "server"]),
});

// --- Recipe ---

export const RecipeSchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  slug: z.string(),
  position: z.number().int().positive(),
  difficulty: z.number().int().min(1).max(3),
  concept_explanation: z.string().optional().nullable(),
  math_notation: z.string().optional().nullable(),
  preview_type: z.enum(["threejs", "canvas2d", "remotion"]),
  preview_entry: z.string().optional().nullable(),
  tags: z.array(z.string()).optional().nullable(),
  category_id: z.number().int().positive(),
  code_examples: z.array(CodeExampleSchema).optional(),
  parameter_definitions: z.array(ParameterDefinitionSchema).optional(),
});

// --- Category ---

export const CategorySchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  slug: z.string(),
  position: z.number().int().positive(),
  category_theory_name: z.string(),
  description: z.string(),
  math_concept: z.string().optional().nullable(),
  icon: z.string().optional().nullable(),
  color_token: z.string(),
  prerequisites: z.string().optional().nullable(),
  recipes: z.array(RecipeSchema).optional(),
});

// --- Learning Path ---

export const LearningPathSchema = z.object({
  id: z.number().int().positive(),
  from_recipe_id: z.number().int().positive(),
  to_recipe_id: z.number().int().positive(),
  relationship: z.enum(["next", "prerequisite", "extends", "alternative"]),
  transition_note: z.string().optional().nullable(),
  from_recipe: RecipeSchema.pick({ id: true, title: true, slug: true }).optional(),
  to_recipe: RecipeSchema.pick({ id: true, title: true, slug: true }).optional(),
});
