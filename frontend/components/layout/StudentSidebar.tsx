"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CalendarDays, CalendarCheck, Search, MessageCircle, Settings, LogOut, } from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
  { name: "My Sessions", href: "/student/sessions", icon: CalendarDays },
  { name: "Bookings", href: "/student/bookings", icon: CalendarCheck },
  { name: "Find Mentors", href: "/student/mentors", icon: Search },
  { name: "Messages", href: "/student/messages", icon: MessageCircle },
  { name: "Settings", href: "/student/settings", icon: Settings },
];

export default function StudentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-gray-900 text-white">
      <div className="border-b border-gray-700 p-6">
        <h2 className="text-xl font-bold">MentorStudent</h2>
        <p className="mt-1 text-sm text-gray-400">Student Portal</p>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href === "/student/mentors" &&
              pathname.startsWith("/student/mentors"));

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors ${
                isActive
                  ? "bg-gray-800 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-700 p-4">
        <Link
          href="/login"
          className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white"
        >
          <LogOut size={19} />
          Logout
        </Link>
      </div>
    </aside>
  );
}


