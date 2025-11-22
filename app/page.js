"use client";

import { useState } from "react";
import { Manrope } from "next/font/google";
import { motion } from "framer-motion";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function StableLanding() {
  const [open, setOpen] = useState(false);

  return (
    <main
      className={`bg-[#F8FFFB] text-gray-900 min-h-screen ${manrope.className}`}
    >
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              className="w-9 h-9 rounded-full object-cover"
            />

            <a
              href="https://www.stable.xyz"
              target="_blank"
              className="font-bold text-xl tracking-wide hover:text-emerald-600 transition"
            >
              <p className="md:text-3xl text-2xl">STABLE</p>
            </a>
          </div>

          <div className="hidden md:flex space-x-8 text-sm text-gray-700 items-center">
            <a href="https://www.stable.xyz/news" target="_blank">
              News
            </a>
            <a href="#team">Team</a>
            <a href="#faq">FAQ</a>
            <a href="https://x.com/stable_xyz" target="_blank">
              X
            </a>
            <a href="https://discord.gg/stablexyz" target="_blank">
              Discord
            </a>
            <a
              href="https://docs.stable.xyz/en/developers/testnet/testnet-information"
              target="_blank"
              className="px-4 py-2 rounded-md bg-emerald-500 text-white hover:bg-emerald-600 transition"
            >
              Join Testnet
            </a>
          </div>

          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setOpen(!open)}
          >
            <span
              className={`h-[2px] w-6 bg-black transition ${
                open && "rotate-45 translate-y-1.5"
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-black transition ${
                open && "opacity-0"
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-black transition ${
                open && "-rotate-45 -translate-y-1.5"
              }`}
            />
          </button>
        </div>

        {open && (
          <div className="md:hidden flex flex-col bg-white border-t border-gray-200 px-6 py-4 space-y-4 text-center">
            <a href="https://www.stable.xyz/news" target="_blank">
              News
            </a>
            <a href="#team">Team</a>
            <a href="#faq">FAQ</a>
            <a href="https://x.com/stable_xyz" target="_blank">
              X
            </a>
            <a href="https://discord.gg/stablexyz" target="_blank">
              Discord
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <motion.section
        className="text-center px-6 py-28"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          $USD₮, Meet the Stablechain
        </h1>

        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
          Stable is an institutional-grade blockchain for USDT delivering
          gasless payments, instant finality, and global financial
          infrastructure.
        </p>

        <div className="mt-10 flex justify-center gap-6 flex-wrap">
          <a
            href="https://forms.gle/LLPfKJbRiuqc7zeE8"
            target="_blank"
            className="px-6 py-3 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600"
          >
            Build on Stable
          </a>

          <a
            href="https://stable-quiz-omega.vercel.app/"
            target="_blank"
            className="px-6 py-3 border border-emerald-500 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50"
          >
            Try Stable Quiz
          </a>
        </div>
      </motion.section>

      {/* FEATURES */}
      <motion.section
        id="chain"
        className="max-w-6xl mx-auto px-6 py-20"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-bold text-center mb-6"
        >
          What is Stable?
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-4 gap-8 mt-10"
          variants={stagger}
        >
          {[
            ["Gasless USDT", "Pay fees directly in USDT without volatility."],
            [
              "Enterprise Ready",
              "Designed for global-scale financial systems.",
            ],
            [
              "Sub-second Finality",
              "Instant settlement for stablecoin payments.",
            ],
            ["EVM Compatible", "Deploy Ethereum dApps without code changes."],
          ].map(([title, text], i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
              className="bg-white border rounded-xl p-6"
            >
              <h3 className="font-bold">{title}</h3>
              <p className="text-gray-600 text-sm mt-2">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* ROADMAP */}
      <motion.section
        className="bg-white border-t border-gray-200 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-bold text-center mb-16"
        >
          Stable Roadmap
        </motion.h2>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <Phase
            phase="Phase 1"
            time="Now"
            title="Bring USDT Onchain"
            desc="Native USDT settlement & gasless transfers."
          />
          <Phase
            phase="Phase 2"
            time="Q4 2025"
            title="Scale Throughput"
            desc="Parallel execution & StableDB."
          />
          <Phase
            phase="Phase 3"
            time="Q2 2026"
            title="Future of Finance"
            desc="DAG consensus & 10k+ TPS."
          />
        </div>
      </motion.section>

      {/* TEAM */}
      <motion.section
        id="team"
        className="bg-white py-20 border-t border-gray-200"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-bold text-center mb-12"
        >
          Team Behind Stable
        </motion.h2>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            {
              name: "Sam Kazemian",
              role: "CTO",
              img: "1.jpg",
              x: "https://x.com/samkazemian",
            },
            {
              name: "Brian Mehler",
              role: "CFO",
              img: "2.jpg",
              x: "https://x.com/mehler",
            },
            { name: "Thibault Reichelt", role: "COO", img: "3.jpg" },
            {
              name: "Ashok",
              role: "Moderator",
              img: "4.jpg",
              x: "https://x.com/mrahsok",
            },
            {
              name: "Thai",
              role: "Moderator",
              img: "5.jpg",
              x: "https://x.com/stwghthaiquocx",
            },
            {
              name: "Yozi",
              role: "Moderator",
              img: "6.jpg",
              x: "https://x.com/LinYue93820",
            },
            {
              name: "Just Vic",
              role: "Moderator",
              img: "7.jpg",
              x: "https://x.com/Shmoey35",
            },
          ].map((member, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="bg-[#F9FFFC] border rounded-xl p-6 text-center"
            >
              <img
                src={`/${member.img}`}
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
              {member.x && (
                <a
                  href={member.x}
                  target="_blank"
                  className="text-emerald-600 text-sm block mt-2"
                >
                  View on X
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section
        id="faq"
        className="max-w-5xl mx-auto py-20 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
      >
        <motion.h2
          variants={fadeUp}
          className="text-3xl font-bold text-center mb-12"
        >
          FAQ
        </motion.h2>

        <FAQ
          q="What is Stable?"
          a="Stable is a USDT-native Layer 1 blockchain for real-world stablecoin payments."
        />
        <FAQ
          q="Is Stable EVM compatible?"
          a="Yes, Ethereum dApps work without changes."
        />
        <FAQ
          q="Does Stable use USDT as gas?"
          a="Stable is fully USDT native and abstracts volatility."
        />
        <FAQ
          q="How to join testnet?"
          a="Click the Join Testnet button above."
        />
      </motion.section>
      <p className="text-center">
        © Stablechain 2025 - Created by{" "}
        <a
          href="https://x.com/Maharsh42439943"
          target="_blank"
          className="font-semibold hover:text-emerald-600 transition"
        >
          Maharshi Patel
        </a>
      </p>
    </main>
  );
}

function Phase({ phase, time, title, desc }) {
  return (
    <motion.div
      className="border border-gray-200 bg-[#F9FFFC] rounded-xl p-6 text-center"
      variants={fadeUp}
    >
      <span className="text-emerald-600 text-sm font-semibold">
        {phase} • {time}
      </span>
      <h3 className="text-lg font-bold mt-3 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </motion.div>
  );
}

function FAQ({ q, a }) {
  return (
    <motion.div className="border-b border-gray-200 py-6" variants={fadeUp}>
      <h3 className="font-semibold text-lg">{q}</h3>
      <p className="text-gray-600 mt-2">{a}</p>
    </motion.div>
  );
}
