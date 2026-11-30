import { useState } from "react";

function AddWork() {
  const [work, setWork] = useState({
    tittle: "",
    describtion: "",
    techStack: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setWork((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    const token = localStorage.getItem("adminToken");

    if (!token) {
      setMessage("Session expired. Please log in again.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://subhashissahu.onrender.com/api/admin/works",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            tittle: work.tittle.trim(),
            describtion: work.describtion.trim(),
            techStack: work.techStack.trim(),
          }),
        }
      );

      const response = await res.text();

      if (!res.ok) {
        console.error("HTTP Status:", res.status);
        console.error("Backend Response:", response);

        throw new Error(
          `Request failed (${res.status}): ${
            response || res.statusText || "No response body"
          }`
        );
      }

      setSuccess(true);
      setMessage("Work added successfully!");

      setWork({
        tittle: "",
        describtion: "",
        techStack: "",
      });

    } catch (error) {
      console.error("Add Work Error:", error.message);
      setMessage(error.message || "Failed to add work.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">

      <div className="w-full max-w-xl mx-auto bg-white">

        <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
          Add New Work
        </h2>

        {message && (
          <div
            role="status"
            className={`mb-4 p-3 rounded-lg text-sm break-words ${
              success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Title
            </label>

            <input
              type="text"
              name="tittle"
              value={work.tittle}
              onChange={handleChange}
              required
              placeholder="Enter project title"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Description
            </label>

            <textarea
              name="describtion"
              value={work.describtion}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Enter project description"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black resize-y"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Tech Stack
            </label>

            <input
              type="text"
              name="techStack"
              value={work.techStack}
              onChange={handleChange}
              required
              placeholder="React, Spring Boot, PostgreSQL"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white font-medium transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-black hover:bg-gray-800"
            }`}
          >
            {loading ? "Adding..." : "Add Work"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddWork;