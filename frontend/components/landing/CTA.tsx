
import Link from "next/link";
import { ArrowRight, GraduationCap, Users, } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* CTA Container */}
        <div className="relative overflow-hidden rounded-3xl bg-indigo-600 px-8 py-16 text-center shadow-xl md:px-16">

          {/* Decorative Circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/10" />

          {/* Main Content */}
          <div className="relative z-10 mx-auto max-w-3xl">

            <p className="mb-4 font-semibold uppercase tracking-wider text-indigo-200">
              Start Your Journey Today
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Ready to Take Your Skills to the Next Level?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
              Connect with experienced mentors, collaborate on real projects,
              and turn your learning goals into achievements.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

              {/* Student Button */}
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                <GraduationCap size={20} />
                Join as Student
                <ArrowRight size={18} />
              </Link>

              {/* Mentor Button */}
              <Link
                href="/register?role=mentor"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                <Users size={20} />
                Become a Mentor
              </Link>

            </div>

            <p className="mt-6 text-sm text-indigo-200">
              Learn together. Build together. Grow together.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
