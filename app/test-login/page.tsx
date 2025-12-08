"use client";

import { useState } from "react";

export default function TestLoginPage() {
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const testLogin = async () => {
    setLoading(true);
    setResult("Testing...");
    
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "admin@adhiperkasa.com",
          password: "admin123",
        }),
      });
      
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
      
      if (data.success && data.data?.token) {
        localStorage.setItem("auth_token", data.data.token);
        setResult(prev => prev + "\n\n✅ Token saved to localStorage!");
      }
    } catch (error) {
      setResult(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Test Login API</h1>
      
      <button
        onClick={testLogin}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? "Testing..." : "Test Login"}
      </button>
      
      <pre className="mt-4 p-4 bg-gray-100 rounded overflow-auto text-sm">
        {result || "Click button to test login API"}
      </pre>
      
      <div className="mt-4">
        <p className="text-sm text-gray-600">
          Credentials: admin@adhiperkasa.com / admin123
        </p>
      </div>
    </div>
  );
}
