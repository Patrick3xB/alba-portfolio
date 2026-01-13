"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login(e: any) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (!error) window.location.href = "/admin/dashboard";
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <form className="bg-white p-8 shadow-xl rounded-lg space-y-4" onSubmit={login}>
        <h2 className="text-xl font-semibold">Admin Login</h2>

        <input
          className="border px-3 py-2 w-full"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border px-3 py-2 w-full"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-black text-white w-full py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}
