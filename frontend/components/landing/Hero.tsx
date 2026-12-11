import Link from "next/link";
import { ArrowRight, Code2, Video, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
            <Users size={16} />
            Learn, Build and Grow Together
          </div>

          <h1 className="text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
            Learn Faster with
            <span className="text-indigo-600"> Expert Mentors</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Connect with experienced mentors, collaborate on code in real time,
            and improve your skills through interactive one-on-one sessions.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-700"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#features"
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Explore Features
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Code2 size={18} className="text-indigo-600" />
              Live Code Editor
            </div>

            <div className="flex items-center gap-2">
              <Video size={18} className="text-indigo-600" />
              Video Sessions
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative">
          <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-2xl">

            {/* Editor Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <span className="text-sm font-medium text-gray-500">
                collaborative-editor.tsx
              </span>
            </div>

            {/* Code Preview */}
            <div className="mt-5 space-y-3 font-mono text-sm">
              <p className="text-purple-600">function LearnTogether() {"{"}</p>
              <p className="pl-6 text-gray-600">
                const mentor = "Experienced Developer";
              </p>
              <p className="pl-6 text-gray-600">
                const student = "Future Engineer";
              </p>
              <p className="pl-6 text-indigo-600">
                mentor.shareKnowledge(student);
              </p>
              <p className="text-purple-600">{"}"}</p>
            </div>

            {/* Collaboration Status */}
            <div className="mt-8 flex items-center justify-between rounded-xl bg-indigo-50 p-4">
              <div>
                <p className="font-semibold text-gray-800">
                  Live Collaboration
                </p>
                <p className="text-xs text-gray-500">
                  Both users are working together
                </p>
              </div>

              <div className="flex -space-x-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-xs font-bold text-white">
                  M
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-purple-600 text-xs font-bold text-white">
                  S
                </div>
              </div>
            </div>

          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 -left-5 rounded-xl bg-white px-5 py-3 shadow-lg">
            <p className="text-sm font-bold text-gray-800">
              Learn by doing
            </p>
            <p className="text-xs text-gray-500">
              Together, in real time
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
