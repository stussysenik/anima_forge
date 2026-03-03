"""DSPy module: recommend learning paths between recipes."""

import dspy


class PathRecommender(dspy.Signature):
    """Given a set of animation recipes, recommend learning paths
    that connect them in a pedagogically sound order."""

    recipe_list: str = dspy.InputField(desc="JSON array of recipe summaries (title, slug, difficulty, category)")
    current_recipe: str = dspy.InputField(desc="The recipe the learner is currently viewing", default="")

    paths: str = dspy.OutputField(desc="JSON array of {from_slug, to_slug, relationship, note}")
    reasoning: str = dspy.OutputField(desc="Explanation of why this ordering is recommended")


path_recommender = dspy.ChainOfThought(PathRecommender)
