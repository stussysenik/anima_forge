import React, { useState, useMemo } from "react";
import {
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  TableContainer,
  TableToolbar,
  TableToolbarSearch,
  Tag,
} from "@carbon/react";

const HEADERS = [
  { key: "position", header: "#" },
  { key: "title", header: "Recipe" },
  { key: "difficulty", header: "Difficulty" },
  { key: "tags", header: "Tags" },
];

const DIFFICULTY_LABELS = ["Beginner", "Intermediate", "Advanced"];
const DIFFICULTY_COLORS = ["green", "blue", "purple"];

export default function RecipeDataTable({ recipes = [], categorySlug }) {
  const rows = useMemo(
    () =>
      recipes.map((r) => ({
        id: r.slug,
        position: r.position,
        title: r.title,
        difficulty: r.difficulty,
        tags: r.tags || [],
        slug: r.slug,
      })),
    [recipes]
  );

  return (
    <div data-cy="carbon-recipe-table">
      <DataTable rows={rows} headers={HEADERS} isSortable>
        {({
          rows,
          headers,
          getHeaderProps,
          getRowProps,
          getTableProps,
          getTableContainerProps,
          onInputChange,
        }) => (
          <TableContainer
            title="Recipes"
            description="All recipes in this category"
            {...getTableContainerProps()}
          >
            <TableToolbar>
              <TableToolbarSearch
                onChange={onInputChange}
                placeholder="Filter recipes..."
                data-cy="carbon-recipe-search"
              />
            </TableToolbar>
            <Table {...getTableProps()} size="lg">
              <TableHead>
                <TableRow>
                  {headers.map((header) => (
                    <TableHeader
                      key={header.key}
                      {...getHeaderProps({ header })}
                    >
                      {header.header}
                    </TableHeader>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => {
                  const recipe = recipes.find((r) => r.slug === row.id);
                  return (
                    <TableRow
                      key={row.id}
                      {...getRowProps({ row })}
                      data-cy="carbon-recipe-row"
                    >
                      {row.cells.map((cell) => (
                        <TableCell key={cell.id}>
                          {cell.info.header === "title" ? (
                            <a
                              href={`/recipes/${row.id}`}
                              className="cds--link"
                              data-cy="carbon-recipe-link"
                            >
                              {cell.value}
                            </a>
                          ) : cell.info.header === "difficulty" ? (
                            <Tag
                              type={
                                DIFFICULTY_COLORS[cell.value - 1] || "gray"
                              }
                              size="sm"
                            >
                              {DIFFICULTY_LABELS[cell.value - 1]}
                            </Tag>
                          ) : cell.info.header === "tags" ? (
                            <span>
                              {(recipe?.tags || []).slice(0, 3).map((tag) => (
                                <Tag
                                  key={tag}
                                  type="cool-gray"
                                  size="sm"
                                  className="mr-1"
                                >
                                  {tag}
                                </Tag>
                              ))}
                            </span>
                          ) : (
                            cell.value
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DataTable>
    </div>
  );
}
