import { ErrorBoundary } from "react-error-boundary";
import "./App.css";
import { useEffect, useState } from "react";
import { ErrorBoundaryFallback, Loading } from "./components";
import { AppRoutes } from "./routes/AppRoutes";

function App() {
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <ErrorBoundary fallback={<ErrorBoundaryFallback />}>
      {isLoading ? <Loading /> : <AppRoutes />}
    </ErrorBoundary>
  );
}

export default App;
