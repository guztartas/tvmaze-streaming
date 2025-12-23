import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import SearchPage from "./pages/SearchPage";
import ShowDetailsPage from "./pages/ShowDetailsPage";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/show/:id" element={<ShowDetailsPage />} />
        <Route
          path="*"
          element={
            <div className="empty-state">
              <h2>Page not found</h2>
              <p>We could not find what you were looking for.</p>
            </div>
          }
        />
      </Routes>
    </Layout>
  );
};

export default App;
