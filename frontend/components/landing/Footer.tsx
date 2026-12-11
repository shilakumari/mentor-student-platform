
import Link from "next/link";
import { Code2, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="bg-gray-950 px-6 py-16 text-gray-300">
      <div className="mx-auto max-w-7xl">

        {/* Footer Main Content */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div>
            <Link href="/" className="mb-5 flex items-center gap-2">
              <div className="rounded-lg bg-indigo-600 p-2">
                <Code2 className="h-6 w-6 text-white" />
              </div>

              <span className="text-xl font-bold text-white">
                1-On-1 Mentor-Student Platform
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Connecting students with experienced mentors through
              collaborative learning, coding, and real-time communication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-indigo-400">
                  Home
                </Link>
              </li>

              <li>
                <Link href="#features" className="hover:text-indigo-400">
                  Features
                </Link>
              </li>

              <li>
                <Link href="#how-it-works" className="hover:text-indigo-400">
                  How It Works
                </Link>
              </li>

              <li>
                <Link href="/register" className="hover:text-indigo-400">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Platform
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/login" className="hover:text-indigo-400">
                  Login
                </Link>
              </li>

              <li>
                <Link href="/register" className="hover:text-indigo-400">
                  Student Registration
                </Link>
              </li>

              <li>
                <Link href="/register?role=mentor" className="hover:text-indigo-400">
                  Become a Mentor
                </Link>
              </li>

              <li>
                <Link href="#features" className="hover:text-indigo-400">
                  Collaborative Editor
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Connect With Us
            </h3>

            <div className="flex gap-4">
              <Link
                href="https://github.com"
                target="_blank"
                aria-label="GitHub"
                className="rounded-lg bg-gray-800 p-3 transition hover:bg-indigo-600"
              >
                <FaGithub size={20} />
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                aria-label="LinkedIn"
                className="rounded-lg bg-gray-800 p-3 transition hover:bg-indigo-600"
              >
                <FaLinkedin size={20} />
              </Link>

              <Link
                href="mailto:contact@example.com"
                aria-label="Email"
                className="rounded-lg bg-gray-800 p-3 transition hover:bg-indigo-600"
              >
                <Mail size={20} />
              </Link>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-gray-800" />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>
            © 2026 MentorStudentPlatform. All rights reserved.
          </p>

          <p>
            Built for learning, collaboration, and growth.
          </p>
        </div>

      </div>
    </footer>
  );
}
