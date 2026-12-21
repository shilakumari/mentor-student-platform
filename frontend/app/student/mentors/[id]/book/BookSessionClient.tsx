"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Video,
  CheckCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const availableTimes = [
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
];

type Mentor = {
  id: number;
  name: string;
  email: string;
  role: string;
  profileImage?: string;
};

type Props = {
  mentorId: string;
};

export default function BookSessionClient({ mentorId }: Props) {
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [availableDates, setAvailableDates] = useState<string[]>([]);

  useEffect(() => {
    const dates = Array.from({ length: 5 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() + index + 1);
      return date.toISOString().split("T")[0];
    });

    setAvailableDates(dates);

    const fetchMentor = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please log in to book a session.");
          return;
        }

        const response = await fetch(
          `${API_URL}/api/users/mentors/${mentorId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load mentor details.");
        }

        const data = await response.json();
        setMentor(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMentor();
  }, [mentorId]);

  const handleBooking = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
      setError("Please select a date and time.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mentorId: Number(mentorId),
          sessionDate: selectedDate,
          sessionTime: selectedTime,
          message,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || "Booking request failed."
        );
      }

      setBookingSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to submit booking."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading mentor details...
      </div>
    );
  }

  if (error && !mentor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <p className="text-red-600">{error}</p>
        <Link
          href="/student/mentors"
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-white"
        >
          Back to Mentors
        </Link>
      </div>
    );
  }

  if (!mentor) return null;

  if (bookingSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border bg-white p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Booking Request Submitted!
          </h1>

          <p className="mt-3 text-gray-600">
            Your request with {mentor.name} has been saved.
            The booking is now pending mentor approval.
          </p>

          <div className="my-6 rounded-xl bg-gray-50 p-5 text-left">
            <p className="text-sm text-gray-500">Mentor</p>
            <p className="font-semibold">{mentor.name}</p>

            <p className="mt-4 text-sm text-gray-500">Date</p>
            <p className="font-semibold">{selectedDate}</p>

            <p className="mt-4 text-sm text-gray-500">Time</p>
            <p className="font-semibold">{selectedTime}</p>

            <p className="mt-4 text-sm text-gray-500">Status</p>
            <p className="font-semibold text-amber-600">PENDING</p>
          </div>

          <Link
            href="/student/dashboard"
            className="block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 py-5">
          <Link
            href={`/student/mentors/${mentorId}`}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Back to Mentor Profile
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Book a Mentoring Session
          </h1>
          <p className="mt-2 text-gray-600">
            Choose your preferred date and time for a one-on-one session.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <form
              onSubmit={handleBooking}
              className="space-y-7 rounded-2xl border bg-white p-7"
            >
              <div>
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <CalendarDays className="text-indigo-600" />
                  Select a Date
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableDates.map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => setSelectedDate(date)}
                      className={`rounded-xl border p-4 text-sm font-medium ${
                        selectedDate === date
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-gray-200 text-gray-700 hover:border-indigo-400"
                      }`}
                    >
                      {new Date(date + "T12:00:00").toLocaleDateString(
                        "en-IN",
                        {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                        }
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-7">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <Clock className="text-indigo-600" />
                  Select a Time
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`rounded-xl border p-4 text-sm font-medium ${
                        selectedTime === time
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-gray-200 text-gray-700 hover:border-indigo-400"
                      }`}
                    >
                      {new Date(`2000-01-01T${time}:00`).toLocaleTimeString(
                        "en-IN",
                        { hour: "2-digit", minute: "2-digit" }
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-7">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold"
                >
                  What would you like to learn? (Optional)
                </label>

                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell the mentor about your learning goals..."
                  className="mt-3 w-full rounded-xl border px-4 py-3 text-sm"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <CheckCircle size={18} />
                {submitting ? "Submitting..." : "Confirm Booking Request"}
              </button>
            </form>
          </section>

          <aside>
            <div className="rounded-2xl border bg-white p-6">
              <h2 className="text-lg font-bold">Booking Summary</h2>

              <div className="mt-5 rounded-xl bg-indigo-50 p-4">
                <p className="text-sm text-indigo-600">Your Mentor</p>
                <h3 className="mt-1 font-bold text-gray-900">
                  {mentor.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {mentor.email}
                </p>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Selected Date</span>
                  <span className="font-semibold">
                    {selectedDate || "Not selected"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Selected Time</span>
                  <span className="font-semibold">
                    {selectedTime || "Not selected"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Session Type</span>
                  <span className="font-semibold">One-on-One</span>
                </div>
              </div>

              <div className="my-5 border-t" />

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Video size={16} />
                Online mentoring session
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
