import ParameterForm from "../app/javascript/carbon/components/ParameterForm";

const RANGE_PARAMS = [
  {
    name: "duration",
    label: "Duration",
    param_type: "range",
    default_value: "1.0",
    min_value: 0.1,
    max_value: 5.0,
    step: 0.1,
    unit: "s",
  },
  {
    name: "start_x",
    label: "Start X",
    param_type: "range",
    default_value: "-2",
    min_value: -5,
    max_value: 5,
    step: 0.5,
    unit: "",
  },
];

const MIXED_PARAMS = [
  ...RANGE_PARAMS,
  {
    name: "easing",
    label: "Easing Preset",
    param_type: "select",
    default_value: "ease-in-out",
    options: { choices: ["linear", "ease-in", "ease-out", "ease-in-out", "bounce"] },
  },
  {
    name: "color_a",
    label: "Color A",
    param_type: "color",
    default_value: "#ff6b6b",
  },
  {
    name: "loop",
    label: "Loop Animation",
    param_type: "toggle",
    default_value: "true",
  },
  {
    name: "particle_count",
    label: "Particle Count",
    param_type: "number",
    default_value: "100",
    min_value: 10,
    max_value: 10000,
    step: 10,
  },
];

export default {
  title: "Carbon/ParameterForm",
  component: ParameterForm,
  parameters: {
    layout: "padded",
  },
};

export const RangeOnly = {
  args: {
    parameters: RANGE_PARAMS,
  },
};

export const AllParamTypes = {
  name: "All Parameter Types",
  args: {
    parameters: MIXED_PARAMS,
  },
};

export const Empty = {
  args: {
    parameters: [],
  },
};
