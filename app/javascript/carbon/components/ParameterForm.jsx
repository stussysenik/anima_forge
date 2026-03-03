import React, { useState, useCallback } from "react";
import { Slider, Toggle, Select, SelectItem, NumberInput, TextInput } from "@carbon/react";
import { z } from "zod";

// Zod validation for parameter values before dispatch
const paramValidators = {
  range: (param) =>
    z.number().min(Number(param.min_value)).max(Number(param.max_value)),
  number: (param) =>
    z.number()
      .min(param.min_value != null ? Number(param.min_value) : -Infinity)
      .max(param.max_value != null ? Number(param.max_value) : Infinity),
  select: (param) =>
    z.string().refine((v) => (param.options?.choices || []).includes(v)),
  color: () => z.string().regex(/^#[0-9a-fA-F]{6}$/),
  toggle: () => z.boolean(),
};

function validateParam(param, value) {
  const validator = paramValidators[param.param_type];
  if (!validator) return { success: true, data: value };
  return validator(param).safeParse(value);
}

export default function ParameterForm({ parameters = [], onParameterChange }) {
  const [values, setValues] = useState(() => {
    const initial = {};
    parameters.forEach((p) => {
      initial[p.name] = p.default_value;
    });
    return initial;
  });
  const [errors, setErrors] = useState({});

  const handleChange = useCallback(
    (name, value) => {
      const param = parameters.find((p) => p.name === name);
      const result = param ? validateParam(param, value) : { success: true };

      if (!result.success) {
        setErrors((prev) => ({ ...prev, [name]: "Invalid value" }));
        return;
      }

      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
      setValues((prev) => ({ ...prev, [name]: value }));
      if (onParameterChange) {
        onParameterChange(name, value);
      }
      // Dispatch custom event so Stimulus controllers can react
      window.dispatchEvent(
        new CustomEvent("carbon:parameter-change", {
          detail: { name, value },
        })
      );
    },
    [onParameterChange, parameters]
  );

  return (
    <div className="space-y-4" data-cy="carbon-parameter-form">
      {parameters.map((param) => {
        switch (param.param_type) {
          case "range":
            return (
              <Slider
                key={param.name}
                id={`carbon-param-${param.name}`}
                labelText={param.label}
                min={Number(param.min_value) || 0}
                max={Number(param.max_value) || 100}
                step={Number(param.step) || 1}
                value={Number(values[param.name])}
                onChange={({ value }) => handleChange(param.name, value)}
                data-cy={`carbon-param-${param.name}`}
              />
            );

          case "toggle":
            return (
              <Toggle
                key={param.name}
                id={`carbon-param-${param.name}`}
                labelText={param.label}
                labelA="Off"
                labelB="On"
                toggled={values[param.name] === "true" || values[param.name] === true}
                onToggle={(checked) => handleChange(param.name, checked)}
                data-cy={`carbon-param-${param.name}`}
              />
            );

          case "select":
            return (
              <Select
                key={param.name}
                id={`carbon-param-${param.name}`}
                labelText={param.label}
                value={values[param.name]}
                onChange={(e) => handleChange(param.name, e.target.value)}
                data-cy={`carbon-param-${param.name}`}
              >
                {(param.options?.choices || []).map((choice) => (
                  <SelectItem key={choice} value={choice} text={choice} />
                ))}
              </Select>
            );

          case "color":
            return (
              <TextInput
                key={param.name}
                id={`carbon-param-${param.name}`}
                labelText={param.label}
                type="color"
                value={values[param.name]}
                onChange={(e) => handleChange(param.name, e.target.value)}
                data-cy={`carbon-param-${param.name}`}
              />
            );

          case "number":
            return (
              <NumberInput
                key={param.name}
                id={`carbon-param-${param.name}`}
                label={param.label}
                min={Number(param.min_value) || 0}
                max={Number(param.max_value) || 1000}
                step={Number(param.step) || 1}
                value={Number(values[param.name])}
                onChange={(e, { value }) => handleChange(param.name, value)}
                data-cy={`carbon-param-${param.name}`}
              />
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
