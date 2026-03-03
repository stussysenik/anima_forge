import NotificationBanner from "../app/javascript/carbon/components/NotificationBanner";

export default {
  title: "Carbon/NotificationBanner",
  component: NotificationBanner,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    kind: {
      control: "select",
      options: ["info", "success", "warning", "error"],
    },
  },
};

export const Info = {
  args: {
    kind: "info",
    title: "New Recipe Available",
    subtitle: "A new animation recipe has been added to the Objects category.",
  },
};

export const Success = {
  args: {
    kind: "success",
    title: "Code Generated",
    subtitle: "Your JavaScript code has been generated successfully.",
  },
};

export const Warning = {
  args: {
    kind: "warning",
    title: "AI Service Offline",
    subtitle: "The AI suggestion service is not running. Start it with: cd python && uvicorn app.main:app",
  },
};

export const Error = {
  args: {
    kind: "error",
    title: "Validation Failed",
    subtitle: "Parameter value is out of range.",
  },
};

export const NonDismissible = {
  name: "Non-dismissible",
  args: {
    kind: "info",
    title: "System Notice",
    subtitle: "This notification cannot be closed.",
    hideCloseButton: true,
  },
};
