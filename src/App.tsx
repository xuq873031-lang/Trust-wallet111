import { HashRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Pools from "./pages/Pools";
import ToastHost from "./components/ToastHost";

const App = () => {
  return (
    <HashRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pools" element={<Pools />} />
        </Routes>
      </MainLayout>
      <ToastHost />
    </HashRouter>
  );
};

export default App;
