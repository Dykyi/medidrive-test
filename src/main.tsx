import { StrictMode } from "react";
import { ServiceLogsPage } from "./features/serviceLogs/pages/ServiceLogsPage";
import { PersistGate } from "redux-persist/integration/react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store, persistor } from "./app/store";
import { ThemeProvider } from "@mui/material";
import { theme } from "./theme";

createRoot(document.getElementById("service-logs")!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider theme={theme}>
          <ServiceLogsPage />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
