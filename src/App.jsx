
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./Components/Home";
import Journey from "./Components/Journey";
import Layout from "./Components/Layout";

import AdminLogin from "./Admin/AdminLogin";
import AdminDashboard from "./Admin/Dashboard";
import ProtectedRoute from "./Admin/ProtectedRoute";

import WorkDetails from "./Components/WorkDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Website */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<Journey />} />
        </Route>

        {/* Admin */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Work */}
        <Route
          path="/work/:id"
          element={<WorkDetails />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
