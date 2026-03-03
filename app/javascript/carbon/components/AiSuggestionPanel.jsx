import React, { useState, useCallback } from "react";
import {
  Button,
  TextArea,
  InlineLoading,
  InlineNotification,
  StructuredListWrapper,
  StructuredListHead,
  StructuredListRow,
  StructuredListCell,
  StructuredListBody,
  Tag,
  Accordion,
  AccordionItem,
} from "@carbon/react";

const AI_ENDPOINTS = {
  "suggest-recipe": { label: "Suggest Recipe", bodyKey: "category_slug" },
  "explain-concept": { label: "Explain Concept", bodyKey: "concept" },
};

export default function AiSuggestionPanel({ categorySlug, mode = "suggest-recipe" }) {
  const [input, setInput] = useState(categorySlug || "");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    const endpoint = AI_ENDPOINTS[mode];
    const body = { [endpoint.bodyKey]: input };
    if (mode === "suggest-recipe" && input !== categorySlug) {
      body.style_hints = input;
      body.category_slug = categorySlug;
    }

    try {
      const resp = await fetch(`/api/v1/ai/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${resp.status}`);
      }

      setResult(await resp.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [input, mode, categorySlug]);

  return (
    <div data-cy="carbon-ai-panel" className="space-y-4">
      <h4 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-2">
        AI Assistant
      </h4>

      <TextArea
        id="ai-input"
        labelText={mode === "explain-concept" ? "Concept to explain" : "Style hints (optional)"}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={
          mode === "explain-concept"
            ? "e.g., functors, morphisms..."
            : "e.g., focus on particle systems..."
        }
        rows={2}
        data-cy="ai-input"
      />

      <Button
        size="sm"
        onClick={handleSubmit}
        disabled={loading}
        data-cy="ai-submit"
      >
        {loading ? <InlineLoading description="Generating..." /> : AI_ENDPOINTS[mode]?.label}
      </Button>

      {error && (
        <InlineNotification
          kind="error"
          title="AI Error"
          subtitle={error}
          lowContrast
          hideCloseButton={false}
          onClose={() => setError(null)}
        />
      )}

      {result && mode === "suggest-recipe" && (
        <Accordion>
          <AccordionItem title={result.title || "Suggested Recipe"} open>
            <div className="space-y-2">
              {result.tags && (
                <div>
                  {result.tags.map((tag) => (
                    <Tag key={tag} type="cool-gray" size="sm" className="mr-1">
                      {tag}
                    </Tag>
                  ))}
                </div>
              )}
              {result.concept_explanation && (
                <p className="text-sm text-text-secondary">{result.concept_explanation}</p>
              )}
            </div>
          </AccordionItem>
        </Accordion>
      )}

      {result && mode === "explain-concept" && (
        <div className="space-y-3" data-cy="ai-explanation-result">
          <p className="text-sm">{result.explanation}</p>
          {result.analogy && (
            <blockquote className="text-sm italic text-text-secondary border-l-2 border-border-default pl-3">
              {result.analogy}
            </blockquote>
          )}
          {result.related_concepts?.length > 0 && (
            <div>
              <span className="text-xs text-text-muted">Related: </span>
              {result.related_concepts.map((c) => (
                <Tag key={c} type="blue" size="sm" className="mr-1">
                  {c}
                </Tag>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
