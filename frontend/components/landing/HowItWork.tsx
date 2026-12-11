import { Search, CalendarCheck, Video, Code2, } from "lucide-react";

// Step data
const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find Your Mentor",
    description:
      "Explore experienced mentors and choose someone who matches your learning goals.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Schedule a Session",
    description:
      "Choose a convenient time and book a one-on-one mentorship session.",
  },
  {
    number: "03",
    icon: Video,
    title: "Connect and Learn",
    description:
      "Join a live video session, discuss problems, and ask questions directly.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Code Together",
    description:
      "Collaborate using a shared code editor and solve programming problems together.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-gray-50 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-semibold text-indigo-600">
            HOW IT WORKS
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Start Learning in Four Simple Steps
          </h2>

          <p className="mt-4 text-gray-600">
            Getting guidance from experienced mentors has never been easier.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="text-center"
              >
                {/* Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-100">
                  <Icon className="h-9 w-9 text-indigo-600" />
                </div>

                {/* Step Number */}
                <span className="mb-3 inline-block text-sm font-bold text-indigo-600">
                  STEP {step.number}
                </span>

                {/* Title */}
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
