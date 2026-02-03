import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

const AlertButtons = lazy(() => import("alertSender/AlertButtons"));
const AlertViewer = lazy(() => import("alertDashboard/AlertViewer"));

const App = () => {
  return (
    <Suspense fallback={<div>Cargando microfrontends...</div>}>
      <Layout
        left={<AlertButtons />}
        right={<AlertViewer />}
      />
    </Suspense>
  );
};

export default App;
