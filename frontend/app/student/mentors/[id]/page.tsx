
import Link from "next/link";
import {
  ArrowLeft,
  Star,
  CalendarDays,
  Clock,
  Video,
  Code2,
  Users,
  CheckCircle,
} from "lucide-react";

// Allow this dynamic route to render at runtime
export const instant = false;

const mentors = [
  {
    id: "1",
    name: "Alex Johnson",
    role: "Senior Full Stack Developer",
    skills: ["React", "Node.js", "MongoDB", "Next.js"],
    rating: 4.9,
    sessions: 120,
    price: 500,
    experience: "6+ Years",
    bio: "I am a passionate Full Stack Developer who enjoys helping students build real-world applications. I specialize in React, Node.js, and modern web technologies.",
  },
  {
    id: "2",
    name: "Sarah Williams",
    role: "Java Backend Developer",
    skills: ["Java", "Spring Boot", "SQL", "Hibernate"],
    rating: 4.8,
    sessions: 95,
    price: 400,
    experience: "5+ Years",
    bio: "I am a Java Backend Developer with experience building scalable applications. I help students understand Java, Spring Boot, databases, and backend development.",
  },
  {
    id: "3",
    name: "David Miller",
    role: "Frontend Developer",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    rating: 4.9,
    sessions: 85,
    price: 450,
    experience: "4+ Years",
    bio: "I enjoy creating modern user interfaces and teaching frontend development. Let's build practical projects and strengthen your development skills.",
  },
  {
    id: "4",
    name: "Emily Brown",
    role: "Python Developer",
    skills: ["Python", "Django", "Machine Learning"],
    rating: 5.0,
    sessions: 150,
    price: 600,
    experience: "7+ Years",
    bio: "I help students learn Python programming, Django, and machine learning through practical examples and project-based learning.",
  },
  {
    id: "5",
    name: "Michael Lee",
    role: "Cloud Engineer",
    skills: ["AWS", "Docker", "Kubernetes", "DevOps"],
    rating: 4.7,
    sessions: 75,
    price: 550,
    experience: "5+ Years",
    bio: "I specialize in cloud infrastructure and DevOps. I enjoy helping students understand AWS, containers, and deployment workflows.",
  },
  {
    id: "6",
    name: "Jessica Taylor",
    role: "Data Structures Mentor",
    skills: ["Java", "DSA", "Algorithms", "Problem Solving"],
    rating: 4.9,
    sessions: 200,
    price: 500,
    experience: "8+ Years",
    bio: "I help students improve their problem-solving skills through data structures, algorithms, and coding interview preparation.",
  },
];

type MentorProfilePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MentorProfilePage({
  params,
}: MentorProfilePageProps) {
  const { id } = await params;

  const mentor = mentors.find((item) => item.id === id);

  if (!mentor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-3xl font-bold text-gray-900">
          Mentor Not Found
        </h1>

        <p className="mt-3 text-gray-600">
          The mentor profile you are looking for does not exist.
        </p>

        <Link
          href="/student/mentors"
          className="mt-6 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          Back to Mentors
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/student/mentors"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Back to Mentors
          </Link>

          <h1 className="text-lg font-bold text-gray-900">
            Mentor Profile
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <section className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-3xl font-bold text-indigo-600">
                  {mentor.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {mentor.name}
                  </h2>

                  <p className="mt-2 text-gray-600">{mentor.role}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Star
                        size={16}
                        className="fill-yellow-400 text-yellow-400"
                      />
                      {mentor.rating} Rating
                    </span>

                    <span className="flex items-center gap-1">
                      <Users size={16} />
                      {mentor.sessions} Sessions
                    </span>
                  </div>
                </div>
              </div>

              <div className="my-8 border-t border-gray-100" />

              <h3 className="text-xl font-bold text-gray-900">
                About Me
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {mentor.bio}
              </p>

              <h3 className="mt-8 text-xl font-bold text-gray-900">
                Skills & Expertise
              </h3>

              <div className="mt-4 flex flex-wrap gap-3">
                {mentor.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-xl font-bold text-gray-900">
                Experience
              </h3>

              <div className="mt-5 flex items-center gap-4">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Code2 size={24} />
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    Professional Developer
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {mentor.experience} of experience
                  </p>
                </div>
              </div>
            </div>
          </section>

          <aside>
            <div className="sticky top-8 rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Session Price
              </p>

              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-gray-900">
                  ₹{mentor.price}
                </span>

                <span className="text-gray-500">/ session</span>
              </div>

              <div className="my-6 border-t border-gray-100" />

              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-indigo-600" />
                  One-on-One Sessions
                </div>

                <div className="flex items-center gap-3">
                  <Video size={18} className="text-indigo-600" />
                  Live Video Mentoring
                </div>

                <div className="flex items-center gap-3">
                  <Code2 size={18} className="text-indigo-600" />
                  Collaborative Coding
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-indigo-600" />
                  Personalized Guidance
                </div>
              </div>

              <Link
                href={`/student/mentors/${id}/book`}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                <CalendarDays size={18} />
                Book a Session
              </Link>

              <p className="mt-4 text-center text-xs text-gray-500">
                Booking functionality will be connected later.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
