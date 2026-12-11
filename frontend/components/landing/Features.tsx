
import { Code2, Video, CalendarDays, MessageCircle, } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Real-Time Collaborative Editor",
    description:
      "Write and edit code together with your mentor. See changes instantly while working on the same code.",
  },
  {
    icon: Video,
    title: "One-on-One Video Sessions",
    description:
      "Connect face-to-face with mentors through interactive video sessions and screen sharing.",
  },
  {
    icon: CalendarDays,
    title: "Easy Session Scheduling",
    description:
      "Find available mentors, schedule sessions, and manage your upcoming mentorship meetings.",
  },
  {
    icon: MessageCircle,
    title: "Interactive Chat",
    description:
      "Discuss problems, exchange code snippets, and keep important conversations in one place.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-semibold text-indigo-600">
            PLATFORM FEATURES
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Everything You Need to Learn and Grow
          </h2>

          <p className="mt-4 text-gray-600">
            A complete mentorship environment designed to make learning
            practical, interactive, and collaborative.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-indigo-100 p-4">
                  <Icon className="h-7 w-7 text-indigo-600" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
