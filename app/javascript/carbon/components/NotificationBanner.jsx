import React, { useState } from "react";
import { InlineNotification } from "@carbon/react";

export default function NotificationBanner({
  kind = "info",
  title = "",
  subtitle = "",
  lowContrast = true,
  hideCloseButton = false,
}) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div data-cy="carbon-notification">
      <InlineNotification
        kind={kind}
        title={title}
        subtitle={subtitle}
        lowContrast={lowContrast}
        hideCloseButton={hideCloseButton}
        onClose={() => setVisible(false)}
      />
    </div>
  );
}
