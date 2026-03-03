"""DSPy module: explain a category theory concept in plain English with analogies."""

import dspy


class ConceptExplainer(dspy.Signature):
    """Explain a category theory / animation concept in plain English,
    with a relatable analogy and connections to related concepts."""

    concept: str = dspy.InputField(desc="The concept to explain (e.g., 'functors', 'morphisms')")
    difficulty_level: int = dspy.InputField(desc="1=Beginner, 2=Intermediate, 3=Advanced", default=1)

    explanation: str = dspy.OutputField(desc="Clear plain-English explanation")
    analogy: str = dspy.OutputField(desc="A relatable real-world analogy")
    related_concepts: str = dspy.OutputField(desc="Comma-separated list of related concepts to explore")


concept_explainer = dspy.ChainOfThought(ConceptExplainer)
