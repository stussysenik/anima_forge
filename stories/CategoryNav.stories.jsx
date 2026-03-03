import CategoryNav from "../app/javascript/carbon/components/CategoryNav";

const MOCK_CATEGORIES = [
  {
    slug: "objects",
    position: 1,
    category_theory_name: "Objects",
    recipes: [
      { slug: "position-tween", title: "Position Tween" },
    ],
  },
  {
    slug: "morphisms",
    position: 2,
    category_theory_name: "Morphisms",
    recipes: [
      { slug: "linear-interpolation", title: "Linear Interpolation" },
    ],
  },
  {
    slug: "natural-transforms",
    position: 6,
    category_theory_name: "Natural Transformations",
    recipes: [
      { slug: "cubic-bezier-easing", title: "Cubic Bezier Easing" },
    ],
  },
  {
    slug: "products",
    position: 7,
    category_theory_name: "Products",
    recipes: [
      { slug: "parallel-property-tween", title: "Parallel Property Tween" },
    ],
  },
  {
    slug: "monads",
    position: 9,
    category_theory_name: "Monads",
    recipes: [
      { slug: "particle-system", title: "Particle System" },
    ],
  },
];

export default {
  title: "Carbon/CategoryNav",
  component: CategoryNav,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    currentSlug: {
      control: "select",
      options: MOCK_CATEGORIES.map((c) => c.slug),
    },
  },
};

export const Default = {
  args: {
    categories: MOCK_CATEGORIES,
    currentSlug: "objects",
  },
};

export const MorphismsActive = {
  name: "Morphisms Active",
  args: {
    categories: MOCK_CATEGORIES,
    currentSlug: "morphisms",
  },
};

export const Empty = {
  args: {
    categories: [],
  },
};
