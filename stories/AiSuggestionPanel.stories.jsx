import AiSuggestionPanel from "../app/javascript/carbon/components/AiSuggestionPanel";

export default {
  title: "Carbon/AiSuggestionPanel",
  component: AiSuggestionPanel,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    mode: {
      control: "select",
      options: ["suggest-recipe", "explain-concept"],
    },
  },
};

export const SuggestRecipe = {
  name: "Suggest Recipe Mode",
  args: {
    categorySlug: "objects",
    mode: "suggest-recipe",
  },
};

export const ExplainConcept = {
  name: "Explain Concept Mode",
  args: {
    categorySlug: "morphisms",
    mode: "explain-concept",
  },
};
