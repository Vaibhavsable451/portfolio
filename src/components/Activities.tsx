"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FiAward,
  FiBookOpen,
  FiExternalLink,
  FiLayers,
} from "react-icons/fi";

const activities = [
  {
    id: "mckinsey-forward",
    category: "Professional Development",
    issuer: "McKinsey.org",
    title: "Forward Program - Core Skills Level",
    date: "10-Week Learning Journey",
    icon: FiLayers,
    image: "/Forward20261207-20-ofoeel (2).pdf",
    description:
      "Completed a 10-week learning program focused on structured problem-solving, critical thinking, effective communication, adaptability, leadership, collaboration, and personal effectiveness.",
    highlights: [
      "Structured Problem-Solving",
      "Critical Thinking",
      "Leadership & Collaboration",
    ],
  },
  {
    id: "ibm-code-modernization",
    category: "Graded Challenge",
    issuer: "IBM",
    title: "AI-Assisted Code Modernization",
    date: "Issued Nov 2026 · Expires Jan 2036",
    icon: FiAward,
    image: "/re.pdf",
    credentialId: "PRV-2026-52197A51",
    description:
      "Successfully completed a graded Software Engineering challenge focused on AI-assisted Python code modernization, legacy bug fixing, regression testing, fleet-service reporting, and data-driven breakdown-risk analysis.",
    highlights: [
      "Python Modernization",
      "Regression Testing",
      "Breakdown-Risk Analysis",
    ],
  },
  {
    id: "nvidia-ai-for-all",
    category: "AI Learning",
    issuer: "NVIDIA",
    title: "AI for All: From Basics to GenAI Practice",
    date: "NVIDIA Training",
    icon: FiBookOpen,
    image: "/nvdia.png",
    description:
      "Completed NVIDIA's AI learning course covering AI fundamentals, machine learning, deep learning, generative AI, and large language model applications.",
    highlights: [
      "AI & Machine Learning",
      "Generative AI",
      "Large Language Models",
    ],
  },
];

export default function Activities() {
  return (
    <section
      id="activities"
      className="relative overflow-hidden bg-gray-950 py-20"
    >
      <div className="pointer-events-none absolute left-10 top-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-400">
            <FiAward />
            Learning &amp; Professional Activities
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
            Recent <span className="text-amber-400">Activities</span>
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 rounded-full bg-amber-500" />
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-400">
            Recent certifications and learning milestones across AI, software
            engineering, leadership, and professional development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            const isPdf = activity.image.toLowerCase().endsWith(".pdf");

            return (
              <motion.article
                key={activity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/90 shadow-xl transition-colors duration-300 hover:border-amber-500/40"
              >
                <a
                  href={activity.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-56 overflow-hidden border-b border-gray-800 bg-gray-950"
                  aria-label={`View ${activity.title} credential`}
                >
                  {isPdf ? (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900">
                      <div className="text-center">
                        <FiAward className="mx-auto mb-4 text-5xl text-amber-400" />
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                          View Certificate PDF
                        </span>
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={activity.image}
                      alt={`${activity.title} certificate`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute right-4 top-4 rounded-full border border-amber-500/30 bg-gray-950/90 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur">
                    {activity.category}
                  </span>
                </a>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-gray-700 bg-gray-950 p-3 text-amber-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-amber-400">
                          {activity.issuer}
                        </p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-white">
                    {activity.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-gray-300">
                    {activity.description}
                  </p>

                  {activity.credentialId && (
                    <div className="mb-5 rounded-lg border border-gray-800 bg-gray-950/70 px-3 py-2 text-xs text-gray-400">
                      Credential ID{" "}
                      <span className="font-semibold text-amber-300">
                        {activity.credentialId}
                      </span>
                    </div>
                  )}

                  <div className="mb-6 flex flex-wrap gap-2">
                    {activity.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-gray-700 bg-gray-800/70 px-3 py-1 text-xs text-gray-300"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <a
                    href={activity.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-gray-950 transition-colors duration-200 hover:bg-amber-300"
                  >
                    View Credential
                    <FiExternalLink />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
