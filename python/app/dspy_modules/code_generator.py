"""DSPy module: generate code for a recipe in a target language."""

import dspy


class CodeGenerator(dspy.Signature):
    """Generate animation code for a recipe in the specified programming language.
    The code should be a working, self-contained example that demonstrates the concept."""

    recipe_title: str = dspy.InputField(desc="Title of the animation recipe")
    recipe_concept: str = dspy.InputField(desc="Concept explanation for the recipe")
    parameters: str = dspy.InputField(desc="JSON of parameter definitions")
    language: str = dspy.InputField(desc="Target language: javascript, wgsl, zig, lua, or ruby")
    context: str = dspy.InputField(desc="Additional context or constraints", default="")

    label: str = dspy.OutputField(desc="Short label for this code example")
    source_code: str = dspy.OutputField(desc="Complete, working source code")
    explanation: str = dspy.OutputField(desc="Brief explanation of the code")
    runtime: str = dspy.OutputField(desc="One of: browser, wasm, lua_vm, server")


code_generator = dspy.ChainOfThought(CodeGenerator)
