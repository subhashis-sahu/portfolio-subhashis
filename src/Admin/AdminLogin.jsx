
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {

    if (!userName || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "https://subhashissahu.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userName,
            password,
          }),
        }
      );

      if (!res.ok) {
        alert("Invalid credentials");
        return;
      }

      const data = await res.json();

      if (!data.token) {
        alert("Token not received from server");
        return;
      }

      localStorage.setItem("adminToken", data.token);

      navigate("/admin/dashboard", { replace: true });

    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong. Please try again.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-6 bg-white shadow rounded w-80">

        <h2 className="text-xl font-bold mb-4">
          Admin Login
        </h2>

        <input
          placeholder="Username"
          className="border p-2 w-full mb-2"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="bg-black text-white px-4 py-2 w-full"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </div>
    </div>
  );
}
