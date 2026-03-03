import RecipeDataTable from "../app/javascript/carbon/components/RecipeDataTable";

const MOCK_RECIPES = [
  {
    slug: "position-tween",
    position: 1,
    title: "Position Tween",
    difficulty: 1,
    tags: ["beginner", "position", "threejs"],
  },
  {
    slug: "linear-interpolation",
    position: 2,
    title: "Linear Interpolation",
    difficulty: 1,
    tags: ["beginner", "color", "lerp"],
  },
  {
    slug: "cubic-bezier-easing",
    position: 3,
    title: "Cubic Bezier Easing",
    difficulty: 2,
    tags: ["intermediate", "easing", "canvas2d"],
  },
  {
    slug: "parallel-property-tween",
    position: 4,
    title: "Parallel Property Tween",
    difficulty: 2,
    tags: ["intermediate", "multi-property", "composition"],
  },
  {
    slug: "particle-system",
    position: 5,
    title: "Particle System",
    difficulty: 3,
    tags: ["advanced", "particles", "physics"],
  },
];

export default {
  title: "Carbon/RecipeDataTable",
  component: RecipeDataTable,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    categorySlug: { control: "text" },
  },
};

export const Default = {
  args: {
    recipes: MOCK_RECIPES,
    categorySlug: "objects",
  },
};

export const Empty = {
  args: {
    recipes: [],
    categorySlug: "empty",
  },
};

export const SingleRecipe = {
  args: {
    recipes: [MOCK_RECIPES[0]],
    categorySlug: "objects",
  },
};
