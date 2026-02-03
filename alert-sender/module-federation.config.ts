import { createModuleFederationConfig } from "@module-federation/enhanced";

export const mfConfig = createModuleFederationConfig({
  name: "alertSender",
  filename: "remoteEntry.js",
  exposes: {
    "./AlertButtons": "./src/components/AlertButtons",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
    "styled-components": { singleton: true },
  },
});
