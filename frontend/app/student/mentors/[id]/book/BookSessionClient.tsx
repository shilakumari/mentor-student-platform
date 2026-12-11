"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CalendarDays, Clock, Video, CheckCircle, } from "lucide-react";

const mentors = [
  { id: "1", name: "Alex Johnson", role: "Senior Full Stack Developer", price: 500 },
  { id: "2", name: "Sarah Williams", role: "Java Backend Developer", price: 400 },
  { id: "3", name: "David Miller", role: "Frontend Developer", price: 450 },
  { id: "4", name: "Emily Brown", role: "Python Developer", price: 600 },
  { id: "5", name: "Michael Lee", role: "Cloud Engineer", price: 550 },
  { id: "6", name: "Jessica Taylor", role: "Data Structures Mentor", price: 500 },
];

const availableDates = [
  "2026-12-12",
  "2026-12-13",
  "2026-12-14",
  "2026-12-15",
  "2026-12-16",
];

const availableTimes = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export default function BookSessionPage() {
  const params = useParams();
  const router = useRouter();

  const mentorId = params.id as string;
  const mentor = mentors.find((item) => item.id === mentorId);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [message, setMessage] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!mentor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-900">
          Mentor Not Found
        </h1>
        <Link
          href="/student/mentors"
          className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 text-white"
        >
          Back to Mentors
        </Link>
      </div>
    );
  }

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
      alert("Please select a date and time.");
      return;
    }

    setBookingSuccess(true);
  };

  if (bookingSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Booking Request Submitted!
          </h1>

          <p className="mt-3 text-gray-600">
            Your session request with {mentor.name} has been submitted
            successfully.
          </p>

          <div className="my-6 rounded-xl bg-gray-50 p-5 text-left">
            <p className="text-sm text-gray-500">Mentor</p>
            <p className="font-semibold text-gray-900">{mentor.name}</p>

            <p className="mt-4 text-sm text-gray-500">Date</p>
            <p className="font-semibold text-gray-900">{selectedDate}</p>

            <p className="mt-4 text-sm text-gray-500">Time</p>
            <p className="font-semibold text-gray-900">{selectedTime}</p>

            <p className="mt-4 text-sm text-gray-500">Session Price</p>
            <p className="font-semibold text-gray-900">₹{mentor.price}</p>
          </div>

          <Link
            href="/student/dashboard"
            className="block rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center px-6 py-5">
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
              className="space-y-7 rounded-2xl border border-gray-200 bg-white p-7"
            >
              <div>
                <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <CalendarDays className="text-indigo-600" />
                  Select a Date
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableDates.map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => setSelectedDate(date)}
                      className={`rounded-xl border p-4 text-sm font-medium transition ${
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

              <div className="border-t border-gray-100 pt-7">
                <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                  <Clock className="text-indigo-600" />
                  Select a Time
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`rounded-xl border p-4 text-sm font-medium transition ${
                        selectedTime === time
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                          : "border-gray-200 text-gray-700 hover:border-indigo-400"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-7">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-900"
                >
                  What would you like to learn? (Optional)
                </label>

                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell the mentor about your learning goals or questions..."
                  className="mt-3 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                <CheckCircle size={18} />
                Confirm Booking Request
              </button>
            </form>
          </section>

          <aside>
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-bold text-gray-900">
                Booking Summary
              </h2>

              <div className="mt-5 rounded-xl bg-indigo-50 p-4">
                <p className="text-sm text-indigo-600">Your Mentor</p>
                <h3 className="mt-1 font-bold text-gray-900">
                  {mentor.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{mentor.role}</p>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Selected Date</span>
                  <span className="font-semibold text-gray-900">
                    {selectedDate || "Not selected"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Selected Time</span>
                  <span className="font-semibold text-gray-900">
                    {selectedTime || "Not selected"}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Session Type</span>
                  <span className="font-semibold text-gray-900">
                    One-on-One
                  </span>
                </div>
              </div>

              <div className="my-5 border-t border-gray-100" />

              <div className="flex justify-between text-base">
                <span className="font-semibold text-gray-700">
                  Total Price
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  ₹{mentor.price}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
                <Video size={16} />
                Online video mentoring session
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

