/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
  decorators: [
    (Story) => {
      // Load Carbon CSS from CDN for Storybook
      if (!document.querySelector('[data-carbon-sb]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/@carbon/styles/css/styles.min.css";
        link.dataset.carbonSb = "";
        document.head.appendChild(link);
      }
      return (
        <div className="cds--scope" style={{ padding: "1rem" }}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
