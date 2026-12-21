"use client";

import { useState } from "react";
import Link from "next/link";
import { Code2, Mail, ArrowLeft, Send, CheckCircle, } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-2"
        >
          <div className="rounded-lg bg-indigo-600 p-2 text-white">
            <Code2 size={25} />
          </div>
          <span className="text-2xl font-bold text-gray-900">
            MentorConnect
          </span>
        </Link>

        {/* Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          {!submitted ? (
            <>
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <Mail size={27} />
                </div>

                <h1 className="text-2xl font-bold text-gray-900">
                  Forgot Password?
                </h1>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  No worries! Enter your registered email address and we'll
                  guide you through resetting your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600">{error}</p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <Send size={17} />
                  Send Reset Instructions
                </button>
              </form>
            </>
          ) : (
            <div className="py-5 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle size={34} />
              </div>

              <h1 className="text-2xl font-bold text-gray-900">
                Request Submitted
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Your request for <strong>{email}</strong> has been accepted by
                this frontend demo. Actual reset instructions will be sent
                after backend integration.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Try another email
              </button>
            </div>
          )}

          <div className="mt-7 border-t border-gray-100 pt-6">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600 transition hover:text-indigo-600"
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          © 2026 MentorConnect. All rights reserved.
        </p>
      </div>
    </main>
  );
}

