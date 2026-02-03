import { createModuleFederationConfig } from "@module-federation/enhanced";

export const mfConfig = createModuleFederationConfig({
  name: "alertDashboard",
  filename: "remoteEntry.js",
  exposes: {
    "./AlertViewer": "./src/components/AlertViewer",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
    "styled-components": { singleton: true },
  },
});
