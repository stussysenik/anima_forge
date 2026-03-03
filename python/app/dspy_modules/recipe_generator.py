"""DSPy module: generate a new animation recipe for a given category."""

import dspy


class RecipeGenerator(dspy.Signature):
    """Given a category theory concept and its existing recipes,
    suggest a new animation recipe that teaches the concept."""

    category_name: str = dspy.InputField(desc="Category theory concept name (e.g., 'Functors')")
    category_description: str = dspy.InputField(desc="Description of the category")
    existing_recipes: str = dspy.InputField(desc="Titles of existing recipes in this category")
    style_hints: str = dspy.InputField(desc="Optional style hints for the recipe", default="")

    title: str = dspy.OutputField(desc="New recipe title (short, descriptive)")
    slug: str = dspy.OutputField(desc="URL-friendly slug for the recipe")
    difficulty: int = dspy.OutputField(desc="Difficulty level: 1=Beginner, 2=Intermediate, 3=Advanced")
    concept_explanation: str = dspy.OutputField(desc="Markdown explanation of the concept")
    preview_type: str = dspy.OutputField(desc="One of: threejs, canvas2d, remotion")
    tags: str = dspy.OutputField(desc="Comma-separated tags for the recipe")
    parameters: str = dspy.OutputField(desc="JSON array of parameter definitions")


recipe_generator = dspy.ChainOfThought(RecipeGenerator)
