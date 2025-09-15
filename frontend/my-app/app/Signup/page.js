"use client";
import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ import router

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const router = useRouter(); // ✅ initialize router

  // 🔥 Function to send request to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isLogin
      ? "http://localhost:5000/login"
      : "http://localhost:5000/signup";

    const body = isLogin
      ? { email, password }
      : { email, password, confirmPassword };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      setMessage(data.message || "Something went wrong");

      // ✅ If login/signup success → redirect to dashboard
      if (res.ok && data.success) {
        router.push("/Dashboard"); // change path as per your app
      }

    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#003366] via-[#0059b3] to-[#0073e6]">
      <div className="max-w-sm w-full bg-white p-8 rounded-2xl shadow-xl">
        {/* Title */}
        <div className="flex mb-6">
          <h2 className="w-full text-2xl font-semibold text-center transition-all duration-500">
            {isLogin ? "Login" : "Signup"}
          </h2>
        </div>

        {/* Toggle buttons */}
        <div className="relative flex w-full border border-gray-300 rounded-xl overflow-hidden mb-6">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 z-10 transition ${
              isLogin ? "text-white" : "text-black"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 z-10 transition ${
              !isLogin ? "text-white" : "text-black"
            }`}
          >
            Signup
          </button>
          <div
            className={`absolute top-0 h-full w-1/2 rounded-xl bg-gradient-to-r from-[#003366] via-[#0059b3] to-[#0073e6] transition-all duration-500 ${
              isLogin ? "left-0" : "left-1/2"
            }`}
          />
        </div>

        {/* Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#003366] via-[#0059b3] to-[#0073e6] text-white font-medium relative overflow-hidden group"
          >
            <span className="relative z-10">{isLogin ? "Login" : "Signup"}</span>
            <span className="absolute left-[-100%] top-0 w-full h-full bg-gradient-to-r from-[#0073e6] via-[#0059b3] to-[#003366] transition-all duration-500 group-hover:left-0"></span>
          </button>
        </form>

        {/* Show backend response */}
        {message && (
          <p className="text-center text-sm text-gray-600 mt-4">{message}</p>
        )}
      </div>
    </div>
  );
}
