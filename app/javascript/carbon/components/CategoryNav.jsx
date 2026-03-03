import React from "react";
import {
  TreeView,
  TreeNode,
} from "@carbon/react";

export default function CategoryNav({ categories = [], currentSlug }) {
  return (
    <nav data-cy="carbon-category-nav">
      <TreeView label="Categories" active={currentSlug}>
        {categories.map((cat) => (
          <TreeNode
            key={cat.slug}
            id={cat.slug}
            label={`${cat.position}. ${cat.category_theory_name}`}
            isExpanded={cat.slug === currentSlug}
            data-cy="carbon-category-node"
          >
            {(cat.recipes || []).map((recipe) => (
              <TreeNode
                key={recipe.slug}
                id={recipe.slug}
                label={recipe.title}
                data-cy="carbon-recipe-node"
                onClick={() => {
                  window.location.href = `/recipes/${recipe.slug}`;
                }}
              />
            ))}
          </TreeNode>
        ))}
      </TreeView>
    </nav>
  );
}
