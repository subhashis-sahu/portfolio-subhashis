import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddWork from "./AddWork";
import ManageWork from "./ManageWork";
import Contact from "./Contact";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("manage");

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
  };

  const tabs = [
    { id: "manage", label: "Manage Works" },
    { id: "add", label: "Add Work" },
    { id: "contact", label: "Contacts" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">

      {/* Responsive Sidebar */}
      <aside className="w-full md:w-64 bg-white shadow-lg p-4 md:p-6 shrink-0">

        <h1 className="text-xl font-bold text-gray-800 mb-4 md:mb-8">
          Admin Panel
        </h1>

        <nav className="flex flex-wrap gap-2 md:flex-col">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm md:text-base
                text-left transition md:w-full
                ${
                  activeTab === tab.id
                    ? "bg-black text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
            >
              {tab.label}
            </button>
          ))}

          <button
            onClick={logout}
            className="px-4 py-2 rounded-lg text-red-500
              hover:bg-red-50 transition md:mt-6 text-left"
          >
            Logout
          </button>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-3 sm:p-6 md:p-10">

        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 md:p-8">

          {activeTab === "manage" && <ManageWork />}

          {activeTab === "add" && <AddWork />}

          {activeTab === "contact" && <Contact />}

        </div>

      </main>
    </div>
  );
}