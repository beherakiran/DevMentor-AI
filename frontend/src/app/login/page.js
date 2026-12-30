"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const inputStyles =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-3 focus:ring-blue-100";

export default function LoginPage() {
  const router = useRouter();
  const { login, error } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [failed, setFailed] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFailed(false);
    setSubmitting(true);

    const success = await login(email, password);

    if (success) {
      router.push("/dashboard");
    } else {
      setFailed(true);
      setSubmitting(false);
    }
  }

  return (
    <main className="grid flex-1 bg-white font-sans text-slate-900 lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-[#0f2547] p-12 text-white lg:flex">
        <p className="text-lg font-semibold">DevMentor AI</p>
        <div className="max-w-md">
          <h2 className="text-4xl leading-tight font-semibold tracking-tight text-balance">
            Pick up where you left off.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-blue-100">
            Your documents, flashcards, quizzes and study plans are ready when
            you are.
          </p>
        </div>
        <p className="text-sm text-blue-200">
          Your AI-powered developer learning companion.
        </p>
      </section>

      {/* Form */}
      <section className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <p className="mb-6 text-xl font-semibold text-[#0f2547] lg:hidden">
          DevMentor AI
        </p>

        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[#0f2547]">
            Log in
          </h1>
          <p className="mt-1.5 text-slate-600">
            Enter your email and password to continue.
          </p>

          <form
            method="post"
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >
            {failed && error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
              >
                {error}
              </p>
            )}

            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputStyles}
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`${inputStyles} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 bottom-1.5 cursor-pointer rounded-md px-2.5 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full cursor-pointer rounded-lg bg-[#0f2547] px-4 py-3 font-medium text-white shadow-sm hover:bg-[#1b3a6b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to DevMentor AI?{" "}
            <Link
              href="/register"
              className="font-medium text-blue-700 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
