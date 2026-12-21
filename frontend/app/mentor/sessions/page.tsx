
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Video,
  CheckCircle,
  XCircle,
  UserRound,
} from "lucide-react";
import MentorSidebar from "@/components/layout/MentorSidebar";

type Booking = {
  id: number;
  studentId: number;
  studentName: string;
  mentorId: number;
  mentorName: string;
  sessionDate: string;
  sessionTime: string;
  message: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  createdAt: string;
};

export default function MentorSessionsPage() {
  const [sessions, setSessions] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${apiUrl}/api/bookings/mentor`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Your session has expired. Please log in again."
            : "Unable to load booking requests."
        );
      }

      const data = await response.json();
      setSessions(data);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const updateStatus = async (
    bookingId: number,
    status: "ACCEPTED" | "REJECTED"
  ) => {
    try {
      setUpdatingId(bookingId);
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${apiUrl}/api/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Unable to update booking status.");
      }

      await fetchSessions();
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingSessions = sessions.filter(
    (session) => session.status === "PENDING"
  );

  const acceptedSessions = sessions.filter(
    (session) => session.status === "ACCEPTED"
  );

  const rejectedSessions = sessions.filter(
    (session) => session.status === "REJECTED"
  );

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

  const statusStyle = (status: Booking["status"]) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "ACCEPTED":
        return "bg-green-100 text-green-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="hidden md:flex">
        <MentorSidebar />
      </div>

      <main className="flex-1 p-6 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Sessions
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your mentoring sessions and student requests.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Pending Requests
              </p>
              <Clock className="text-yellow-600" size={24} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {pendingSessions.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Accepted Sessions
              </p>
              <CalendarDays className="text-indigo-600" size={24} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {acceptedSessions.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Rejected Requests
              </p>
              <XCircle className="text-red-600" size={24} />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {rejectedSessions.length}
            </p>
          </div>
        </div>

        {/* Session List */}
        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
            Loading booking requests...
          </div>
        ) : error ? (
          <div className="rounded-xl border bg-white p-8 text-center">
            <p className="text-red-600">{error}</p>
            <button
              onClick={() => {
                setLoading(true);
                fetchSessions();
              }}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        ) : sessions.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <CalendarDays className="mx-auto text-gray-400" size={40} />
            <h2 className="mt-4 text-lg font-semibold text-gray-900">
              No booking requests yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Student booking requests will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="rounded-xl border bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row">
                  <div className="flex gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                      <UserRound size={24} />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-gray-900">
                        {session.studentName}
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Student
                      </p>
                      <p className="mt-2 font-medium text-gray-800">
                        Mentoring Session
                      </p>
                      {session.message && (
                        <p className="mt-2 text-sm text-gray-600">
                          Message: {session.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${statusStyle(
                        session.status
                      )}`}
                    >
                      {session.status}
                    </span>
                  </div>
                </div>

                {/* Session Details */}
                <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CalendarDays size={18} className="text-indigo-600" />
                    {formatDate(session.sessionDate)}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock size={18} className="text-indigo-600" />
                    {formatTime(session.sessionTime)}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap gap-3 border-t pt-5">
                  {session.status === "PENDING" ? (
                    <>
                      <button
                        onClick={() =>
                          updateStatus(session.id, "ACCEPTED")
                        }
                        disabled={updatingId === session.id}
                        className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                      >
                        <CheckCircle size={16} />
                        {updatingId === session.id
                          ? "Updating..."
                          : "Accept Booking"}
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(session.id, "REJECTED")
                        }
                        disabled={updatingId === session.id}
                        className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <XCircle size={16} />
                        Reject Booking
                      </button>
                    </>
                  ) : session.status === "ACCEPTED" ? (
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <CheckCircle size={18} />
                      Booking Accepted
                      <button
                        type="button"
                        disabled
                        title="Video sessions will be implemented later"
                        className="ml-3 flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white opacity-60"
                      >
                        <Video size={16} />
                        Start Session (Coming Soon)
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-red-600">
                      <XCircle size={18} />
                      Booking Rejected
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

