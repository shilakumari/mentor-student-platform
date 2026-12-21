
"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { ArrowLeft, Play, Users, Video, MessageCircle, Save, Circle, } from "lucide-react";
import Link from "next/link";

const starterCode: Record<string, string> = {
  javascript: `// Welcome to your mentoring session!

function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Student"));`,

  typescript: `// Welcome to your mentoring session!

function greet(name: string): string {
  return "Hello, " + name + "!";
}

console.log(greet("Student"));`,

  java: `// Welcome to your mentoring session!

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Student!");
    }
}`,

  python: `# Welcome to your mentoring session!

def greet(name):
    return "Hello, " + name + "!"

print(greet("Student"))`,
};

export default function WorkspacePage() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(starterCode.javascript);
  const [runMessage, setRunMessage] = useState("");

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    setCode(starterCode[newLanguage]);
    setRunMessage("");
  };

  return (
    <div className="flex h-screen flex-col bg-gray-950 text-white">

      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b border-gray-800 px-6">

        <div className="flex items-center gap-4">
          <Link
            href="/student/sessions"
            className="text-gray-400 transition hover:text-white"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="text-sm font-semibold">
              Collaborative Coding Session
            </h1>
            <p className="text-xs text-gray-400">
              React Development • Session #1
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">

          <div className="hidden items-center gap-2 text-sm text-green-400 sm:flex">
            <Circle size={9} fill="currentColor" />
            Connected
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Users size={17} />
            <span>2 Participants</span>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold transition hover:bg-indigo-700"
          >
            <Video size={17} />
            Join Video
          </button>

        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex min-h-0 flex-1">

        {/* Editor Area */}
        <main className="flex min-w-0 flex-1 flex-col">

          {/* Editor Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 bg-gray-900 px-5 py-3">

            <div className="flex items-center gap-3">

              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="java">Java</option>
                <option value="python">Python</option>
              </select>

              <span className="text-xs text-gray-400">
                main.{language === "javascript"
                  ? "js"
                  : language === "typescript"
                    ? "ts"
                    : language === "java"
                      ? "java"
                      : "py"}
              </span>

            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={() => setRunMessage("Code execution will be connected later.")}
                className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold transition hover:bg-green-700"
              >
                <Play size={16} />
                Run Code
              </button>

              <button
                type="button"
                onClick={() => setRunMessage("Your code is currently stored in this page's state.")}
                className="rounded-lg border border-gray-700 p-2 text-gray-300 transition hover:bg-gray-800"
                title="Save"
              >
                <Save size={17} />
              </button>

            </div>
          </div>

          {/* Monaco Editor */}
          <div className="min-h-0 flex-1">
            <Editor
              height="100%"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value ?? "")}
              options={{
                fontSize: 14,
                minimap: { enabled: true },
                wordWrap: "on",
                automaticLayout: true,
                scrollBeyondLastLine: false,
                padding: { top: 16 },
                tabSize: 2,
              }}
            />
          </div>

          {/* Output Panel */}
          <div className="h-32 shrink-0 border-t border-gray-800 bg-gray-900">

            <div className="flex items-center justify-between border-b border-gray-800 px-5 py-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                Console Output
              </h3>

              <button
                type="button"
                onClick={() => setRunMessage("")}
                className="text-xs text-gray-400 hover:text-white"
              >
                Clear
              </button>
            </div>

            <div className="p-4 text-sm text-gray-400">
              {runMessage || "Output will appear here when code execution is implemented."}
            </div>

          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden w-72 shrink-0 flex-col border-l border-gray-800 bg-gray-900 lg:flex">

          {/* Participants */}
          <div className="border-b border-gray-800 p-5">

            <h2 className="mb-4 text-sm font-semibold">
              Participants
            </h2>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold">
                  AJ
                </div>

                <div>
                  <p className="text-sm font-medium">Alex Johnson</p>
                  <p className="text-xs text-gray-400">Mentor</p>
                </div>

                <span className="ml-auto h-2 w-2 rounded-full bg-green-500" />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-600 text-xs font-bold">
                  ST
                </div>

                <div>
                  <p className="text-sm font-medium">You</p>
                  <p className="text-xs text-gray-400">Student</p>
                </div>

                <span className="ml-auto h-2 w-2 rounded-full bg-green-500" />
              </div>

            </div>
          </div>

          {/* Session Information */}
          <div className="border-b border-gray-800 p-5">

            <h2 className="mb-3 text-sm font-semibold">
              Session Information
            </h2>

            <div className="space-y-3 text-sm">

              <div>
                <p className="text-xs text-gray-500">Topic</p>
                <p className="mt-1 text-gray-300">React Development</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Duration</p>
                <p className="mt-1 text-gray-300">60 Minutes</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Session Status</p>
                <p className="mt-1 text-green-400">In Progress</p>
              </div>

            </div>
          </div>

          {/* Chat Placeholder */}
          <div className="flex flex-1 flex-col items-center justify-center p-5 text-center">

            <MessageCircle size={30} className="mb-3 text-gray-500" />

            <h3 className="text-sm font-semibold">
              Session Chat
            </h3>

            <p className="mt-2 text-xs text-gray-400">
              Session chat will be integrated in a later step.
            </p>

          </div>

        </aside>
      </div>
    </div>
  );
}

