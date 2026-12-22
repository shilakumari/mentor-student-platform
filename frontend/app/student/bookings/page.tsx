"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Hourglass,
} from "lucide-react";

import StudentSidebar from "@/components/layout/StudentSidebar";

type Booking = {
  id: number;
  studentId: number;
  mentorId: number;
  mentorName?: string | null;
  sessionDate: string;
  sessionTime: string;
  message: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
};

export default function StudentBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/bookings/student`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load your bookings.");
        }

        setBookings(await response.json());
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const statusDetails = (status: Booking["status"]) => {
    if (status === "ACCEPTED") {
      return {
        label: "Accepted",
        style: "bg-green-100 text-green-700",
        icon: <CheckCircle size={18} />,
      };
    }

    if (status === "REJECTED") {
      return {
        label: "Rejected",
        style: "bg-red-100 text-red-700",
        icon: <XCircle size={18} />,
      };
    }

    return {
      label: "Pending Approval",
      style: "bg-yellow-100 text-yellow-700",
      icon: <Hourglass size={18} />,
    };
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const formatTime = (time: string) =>
    new Date(`2000-01-01T${time}`).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:flex">
        <StudentSidebar />
      </div>

      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-3xl font-bold text-gray-900">
          My Bookings
        </h1>
        <p className="mt-2 mb-8 text-gray-500">
          Track your mentoring session requests and their status.
        </p>

        {loading ? (
          <div className="rounded-xl border bg-white p-8 text-center text-gray-500">
            Loading your bookings...
          </div>
        ) : error ? (
          <div className="rounded-xl border bg-white p-8 text-center text-red-600">
            {error}
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <CalendarDays className="mx-auto text-gray-400" size={40} />
            <h2 className="mt-4 font-semibold text-gray-900">
              No bookings yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Your mentoring session requests will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => {
              const status = statusDetails(booking.status);

              return (
                <div
                  key={booking.id}
                  className="rounded-xl border bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">
                        Mentoring Session
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Booking #{booking.id} · Mentor: {booking.mentorName || `Mentor #${booking.mentorId}`}
                      </p>
                    </div>

                    <span
                      className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${status.style}`}
                    >
                      {status.icon}
                      {status.label}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CalendarDays size={18} className="text-indigo-600" />
                      {formatDate(booking.sessionDate)}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={18} className="text-indigo-600" />
                      {formatTime(booking.sessionTime)}
                    </div>
                  </div>

                  {booking.message && (
                    <p className="mt-4 text-sm text-gray-600">
                      <strong>Your message:</strong> {booking.message}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

