import { createModuleFederationConfig } from "@module-federation/enhanced";

export const mfConfig = createModuleFederationConfig({
  name: "host",

  remotes: {
    alertSender: "alertSender@http://localhost:3001/remoteEntry.js",
    alertDashboard: "alertDashboard@http://localhost:3002/remoteEntry.js",
  },

  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
    "styled-components": { singleton: true },
  },
});
