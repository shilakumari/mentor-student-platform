import Link from "next/link";
import { Code2 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-2">
            <Code2 className="h-6 w-6 text-white" />
          </div>

          <span className="text-xl font-bold text-gray-900">
            1-On-1 Mentor-Student Platform
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="#features" className="text-gray-600 hover:text-indigo-600">
            Features
          </Link>

          <Link href="#how-it-works" className="text-gray-600 hover:text-indigo-600">
            How It Works
          </Link>

          <Link href="#about" className="text-gray-600 hover:text-indigo-600">
            About
          </Link>
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 font-medium text-gray-700 hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}
