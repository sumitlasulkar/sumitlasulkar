"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useTransform,
} from "framer-motion";
import { doc, getDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { DEFAULT_PORTFOLIO, PortfolioData } from "@/lib/defaultPortfolio";
import Navbar from "@/components/Navbar";
import {
  ArrowUpRight,
  Download,
  GraduationCap,
  Briefcase,
  Cpu,
  Rocket,
  Award,
  PlayCircle,
  CodeXml,
  Link,
  Camera,
  Mail,
  Send,
  ChevronDown,
  CheckCircle2,
  Circle,
  MapPin,
  Calendar,
  X,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 36, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 140, damping: 18 },
  },
};

const glassCard =
  "group relative overflow-hidden border border-rose-100/90 bg-white/90 backdrop-blur-xl shadow-[0_12px_36px_-12px_rgba(244,63,94,0.1)] hover:border-rose-300/90 hover:shadow-[0_24px_54px_-14px_rgba(244,63,94,0.22)] transition-all duration-300";

/** Interactive 3D Tilt + Live Glare Card */
function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const smoothX = useSpring(x, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [4, -4]);
  const rotateY = useTransform(smoothX, [0, 1], [-4, 4]);

  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const glareBg = useMotionTemplate`radial-gradient(340px circle at ${glareX} ${glareY}, rgba(255, 46, 99, 0.11), rgba(255, 107, 43, 0.07) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      variants={cardItem}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ y: -6 }}
      className={`${glassCard} ${className}`}
    >
      {/* Top Gradient Accent Hairline on Hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#FF2E63] via-[#FF4D4D] to-[#FF6B2B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <motion.div
        style={{ background: glareBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      {children}
    </motion.div>
  );
}

/** Magnetic Cursor-Pull Wrapper for Primary Buttons */
function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

/** Animated Section Header with Self-Drawing Divider */
function SectionHeader({
  icon: Icon,
  index,
  title,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  index: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-4">
      {Icon && (
        <motion.div
          whileHover={{ rotate: 12, scale: 1.12 }}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF0F3] to-orange-50 border border-rose-200/80 text-[#FF2E63] shadow-sm"
        >
          <Icon className="h-6 w-6" />
        </motion.div>
      )}
      <div className="flex-1 space-y-1">
        <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF2E63]">
          {index}
        </span>
        <div className="flex items-center gap-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#3B1122] shrink-0">
            {title}
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden sm:block h-[2px] flex-1 origin-left rounded-full bg-gradient-to-r from-rose-200 via-orange-200 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [showDaily, setShowDaily] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", mobile: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Live Mouse Spotlight
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(540px circle at ${smoothX}px ${smoothY}px, rgba(255, 46, 99, 0.07), rgba(255, 107, 43, 0.04) 45%, transparent 80%)`;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    const handleScroll = () => setShowTopBtn(window.scrollY > 500);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    getDoc(doc(db, "portfolio", "content"))
      .then((snap) => {
        if (snap.exists()) setData({ ...DEFAULT_PORTFOLIO, ...(snap.data() as Partial<PortfolioData>) });
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await addDoc(collection(db, "messages"), {
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
        message: form.message.trim(),
        createdAt: serverTimestamp(),
        read: false,
      });
      setForm({ name: "", email: "", mobile: "", message: "" });
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const socialItems = [
    { name: "GitHub", href: data.socials.github, icon: CodeXml },
    { name: "LinkedIn", href: data.socials.linkedin, icon: Link },
    { name: "YouTube", href: data.socials.youtube, icon: PlayCircle },
    { name: "Instagram", href: data.socials.instagram, icon: Camera },
    { name: "X / Twitter", href: data.socials.twitter, icon: X },
  ].filter((s) => s.href);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FFFDFD] text-[#3B1122] selection:bg-rose-100 selection:text-[#FF2E63]">
      {/* Live Cursor Spotlight */}
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3.5px] origin-left bg-gradient-to-r from-[#FF2E63] via-[#FF4D4D] to-[#FF6B2B] shadow-[0_0_14px_rgba(255,46,99,0.55)]"
      />

      {/* Soft Pink Dotted Grid */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(244, 114, 182, 0.25) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Drifting Pastel Ambient Orbs */}
      <motion.div
        animate={{ x: [0, 80, -40, 0], y: [0, -50, 35, 0], scale: [1, 1.15, 0.94, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed -top-32 left-1/4 h-[28rem] w-[40rem] rounded-full bg-rose-200/40 blur-[125px]"
      />
      <motion.div
        animate={{ x: [0, -65, 45, 0], y: [0, 55, -35, 0], scale: [1, 0.92, 1.12, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none fixed bottom-0 right-0 h-[26rem] w-[34rem] rounded-full bg-orange-200/40 blur-[125px]"
      />

      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl space-y-28 px-4 py-8 sm:px-6 lg:py-12">
        {/* 1. ABOUT / HERO */}
        <motion.section
          id="home"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="scroll-mt-36 grid gap-6 lg:grid-cols-12"
        >
          <TiltCard className="lg:col-span-8 rounded-3xl p-8 sm:p-11">
            {/* Floating Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mb-5 inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-[#FFF0F3] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FF2E63]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2E63] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF2E63]" />
              </span>
              Portfolio • Open to Opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-[#FF2E63] via-[#FF4D4D] to-[#FF6B2B] bg-clip-text text-transparent leading-[1.1]"
            >
              {data.about.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="relative mt-5 max-w-2xl text-base sm:text-lg text-[#7C525E] leading-relaxed"
            >
              {data.about.about}
            </motion.p>

            {/* Magnetic Action Buttons */}
            <div className="relative mt-8 flex flex-wrap gap-4">
              <Magnetic>
                <motion.a
                  whileHover={{ scale: 1.04, boxShadow: "0 18px 34px -8px rgba(255,46,99,0.45)" }}
                  whileTap={{ scale: 0.96 }}
                  href="#contact"
                  className="relative overflow-hidden inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-rose-500/25 transition"
                >
                  <motion.span
                    initial={{ x: "-120%" }}
                    animate={{ x: "240%" }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2.8, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-white/35 blur-sm"
                  />
                  <Mail className="h-5 w-5 relative" /> <span className="relative">Contact Me</span>
                </motion.a>
              </Magnetic>

              {data.about.resumeUrl && (
                <Magnetic>
  <motion.a
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
    href="/Sumit_Lasulkar_Resume.pdf"
    download="Sumit_Lasulkar_Resume.pdf"
    className="inline-flex items-center gap-2 rounded-2xl border border-rose-200 bg-[#FFF0F3] px-7 py-3.5 text-base font-bold text-[#E11D48] hover:bg-rose-100 hover:border-rose-300 transition"
  >
    <Download className="h-5 w-5" /> Download Resume
  </motion.a>
</Magnetic>
              )}
            </div>

            {/* Social Tabs inside About */}
            <div className="relative mt-8 flex flex-wrap gap-2.5 pt-6 border-t border-rose-100">
              {socialItems.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.name}
                    whileHover={{ y: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-100 bg-[#FFF8F9] px-4 py-2 text-sm font-bold text-[#4A1525] hover:border-rose-300 hover:bg-[#FFF0F3] hover:text-[#FF2E63] transition"
                  >
                    <Icon className="h-4 w-4 text-[#FF2E63]" /> {s.name}
                  </motion.a>
                );
              })}
            </div>
          </TiltCard>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <TiltCard className="rounded-3xl p-8 flex flex-col justify-center">
              <span className="relative inline-flex w-fit rounded-full bg-[#FFF0F3] border border-rose-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF2E63]">
                SGPA / CGPA
              </span>
              <motion.span
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 160 }}
                className="relative mt-3 text-4xl sm:text-5xl font-black bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] bg-clip-text text-transparent"
              >
                {data.about.sgpa}
              </motion.span>
            </TiltCard>

            <TiltCard className="rounded-3xl p-8 flex flex-col justify-center">
              <span className="relative inline-flex w-fit rounded-full bg-[#FFF0F3] border border-rose-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF2E63]">
                Focus Areas
              </span>
              <span className="relative mt-3 text-lg sm:text-xl font-bold text-[#3B1122] leading-snug">
                {data.about.focusAreas}
              </span>
            </TiltCard>
          </div>
        </motion.section>

        {/* 2. EDUCATION */}
        <motion.section
          id="education"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={GraduationCap} index="01 // ACADEMIC" title="Education" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {data.education.map((edu, i) => (
              <TiltCard key={i} className="rounded-3xl p-7 sm:p-8 space-y-3">
                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#3B1122] group-hover:text-[#FF2E63] transition">
                    {edu.degreeName}
                  </h3>
                  <span className="rounded-full bg-[#FFF0F3] border border-rose-100 px-3.5 py-1 text-xs sm:text-sm font-bold text-[#FF2E63]">
                    {edu.startYear} – {edu.endYear}
                  </span>
                </div>
                <p className="relative text-base sm:text-lg font-bold text-[#FF6B2B]">{edu.percentage}</p>
                <p className="relative text-base font-semibold text-[#4A1525]">{edu.collegeName}</p>
                <p className="relative text-sm text-[#7C525E]">{edu.universityName}</p>
                {edu.thingsLearned && (
                  <p className="relative pt-3 text-sm sm:text-base text-[#7C525E] border-t border-rose-100 leading-relaxed">
                    <span className="text-[#3B1122] font-bold">Learned:</span> {edu.thingsLearned}
                  </p>
                )}
                {edu.additionalNote && (
                  <p className="relative text-sm italic text-[#8A5A67]">{edu.additionalNote}</p>
                )}
              </TiltCard>
            ))}
          </motion.div>
        </motion.section>

        {/* 3. SKILLS (WITH ANIMATED SHIMMER BARS) */}
        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={Cpu} index="02 // TOOLKIT" title="Skills" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {data.skills.map((grp, i) => (
              <TiltCard key={i} className="rounded-3xl p-7 sm:p-8 space-y-4">
                <div className="relative flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-[#3B1122] group-hover:text-[#FF2E63] transition">
                    {grp.mainSkillHeader}
                  </h3>
                  <span className="rounded-full bg-[#FFF0F3] border border-rose-100 px-3 py-0.5 text-sm font-extrabold text-[#FF2E63]">
                    {grp.percentage}%
                  </span>
                </div>
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-rose-100/90 p-[2px]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, Math.max(0, grp.percentage))}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B]"
                  >
                    <motion.span
                      initial={{ x: "-100%" }}
                      animate={{ x: "220%" }}
                      transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
                      className="absolute inset-y-0 w-1/3 bg-white/45 blur-[2px]"
                    />
                  </motion.div>
                </div>
                <div className="relative flex flex-wrap gap-2 pt-1">
                  {grp.subSkills.map((s, j) => (
                    <motion.span
                      key={j}
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="rounded-xl border border-rose-100 bg-[#FFF8F9] px-3.5 py-1.5 text-sm font-semibold text-[#4A1525] hover:border-rose-300 hover:bg-[#FFF0F3] hover:text-[#FF2E63] transition cursor-default"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </motion.section>

        {/* 4. PROJECTS */}
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={CodeXml} index="03 // WORK" title="Projects" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {data.projects.map((p, i) => (
              <TiltCard key={i} className="flex flex-col justify-between rounded-3xl p-7 sm:p-8">
                <div className="relative space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-black tracking-widest text-rose-300">
                        PROJECT 0{i + 1}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#3B1122] group-hover:text-[#FF2E63] transition">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-[#FF6B2B]">{p.tagline}</p>
                    </div>
                    {(p.startDate || p.endDate) && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-100 bg-[#FFF8F9] px-3 py-1 text-xs font-semibold text-[#7C525E] shrink-0">
                        <Calendar className="h-3.5 w-3.5 text-[#FF2E63]" /> {p.startDate} – {p.endDate}
                      </span>
                    )}
                  </div>
                  <p className="text-base text-[#7C525E] leading-relaxed">{p.description}</p>
                  {p.extraNote && (
                    <p className="text-sm text-[#4A1525] border-l-2 border-[#FF2E63] pl-3.5 py-1.5 bg-[#FFF8F9] rounded-r-lg">
                      {p.extraNote}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.techStack.map((t, j) => (
                      <motion.span
                        key={j}
                        whileHover={{ scale: 1.07, y: -1 }}
                        className="rounded-lg bg-[#FFF0F3] border border-rose-100 px-3 py-1 text-xs sm:text-sm font-bold text-[#4A1525]"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div className="relative mt-6 flex flex-wrap gap-5 pt-4 border-t border-rose-100 text-sm font-bold">
                  {p.gitLink && (
                    <motion.a
                      whileHover={{ x: 3 }}
                      href={p.gitLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#3B1122] hover:text-[#FF2E63] transition"
                    >
                      Git Code <ArrowUpRight className="h-4 w-4" />
                    </motion.a>
                  )}
                  {p.projectLink && (
                    <motion.a
                      whileHover={{ x: 3 }}
                      href={p.projectLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#FF2E63] hover:text-[#FF6B2B] transition"
                    >
                      Live Project <ArrowUpRight className="h-4 w-4" />
                    </motion.a>
                  )}
                  {p.extraLinks
                    ?.filter((l) => l.url)
                    .map((l, idx) => (
                      <motion.a
                        key={idx}
                        whileHover={{ x: 3 }}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#FF6B2B] hover:underline transition"
                      >
                        {l.label || "Link"} <ArrowUpRight className="h-4 w-4" />
                      </motion.a>
                    ))}
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </motion.section>

        {/* 5. EXPERIENCE (INTERACTIVE TIMELINE) */}
        <motion.section
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={Briefcase} index="04 // JOURNEY" title="Experience" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="relative pl-6 sm:pl-9 space-y-6 before:absolute before:left-[9px] sm:before:left-[13px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#FF2E63] before:via-[#FF6B2B] before:to-rose-100"
          >
            {data.experience.map((exp, i) => (
              <div key={i} className="relative">
                {/* Timeline Glowing Dot */}
                <span className="absolute -left-6 sm:-left-9 top-8 flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-white border-2 border-[#FF2E63] shadow-md shadow-rose-500/20">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B]" />
                </span>

                <TiltCard className="rounded-3xl p-7 sm:p-8 space-y-3">
                  <div className="relative flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#3B1122] group-hover:text-[#FF2E63] transition">
                      {exp.name}
                    </h3>
                    <span className="rounded-full bg-[#FFF0F3] border border-rose-100 px-3.5 py-1 text-xs sm:text-sm font-bold text-[#FF2E63]">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <div className="relative flex flex-wrap items-center gap-3.5 text-base">
                    <span className="font-bold text-[#FF6B2B]">{exp.companyName}</span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 text-sm text-[#7C525E]">
                        <MapPin className="h-4 w-4 text-[#FF2E63]" /> {exp.location}
                      </span>
                    )}
                  </div>
                  <p className="relative text-base text-[#7C525E] leading-relaxed">{exp.description}</p>
                  {exp.extraSection && (
                    <p className="relative pt-3 text-sm sm:text-base text-[#4A1525] border-t border-rose-100">
                      {exp.extraSection}
                    </p>
                  )}
                </TiltCard>
              </div>
            ))}
          </motion.div>
        </motion.section>

        {/* 6. NEXT-GEN SOFTWARE ENGINEER SERIES (WITH DAILY UPDATE TOGGLE) */}
        <motion.section
          id="nextgen"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={PlayCircle} index="05 // SERIES" title="Next-Gen Series" />

          <TiltCard className="rounded-3xl p-8 sm:p-10 space-y-6">
            <div className="relative flex flex-wrap items-start justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F3] border border-rose-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF2E63]">
                  <PlayCircle className="h-4 w-4" /> Series & Roadmap
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] bg-clip-text text-transparent">
                  {data.nextGen.name}
                </h2>
                <p className="text-base text-[#7C525E] leading-relaxed">
                  {data.nextGen.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {data.nextGen.ytLink && (
                  <Magnetic>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={data.nextGen.ytLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] px-5 py-3 text-sm font-bold text-white shadow-md shadow-rose-500/20"
                    >
                      <PlayCircle className="h-4 w-4" /> YouTube
                    </motion.a>
                  </Magnetic>
                )}
                {data.nextGen.gitLink && (
                  <Magnetic>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={data.nextGen.gitLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-[#FFF0F3] px-5 py-3 text-sm font-bold text-[#E11D48] hover:bg-rose-100 transition"
                    >
                      <CodeXml className="h-4 w-4" /> GitHub Repo
                    </motion.a>
                  </Magnetic>
                )}
              </div>
            </div>

            {/* Collapsible Daily Updates Toggle */}
            <div className="relative border-t border-rose-100 pt-5">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowDaily(!showDaily)}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-[#FFF8F9] px-5 py-2.5 text-sm font-bold text-[#E11D48] hover:bg-[#FFF0F3] transition"
              >
                <span>
                  {showDaily ? "Hide" : "View"} Daily Progress Updates ({data.nextGen.dailyUpdates.length})
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${showDaily ? "rotate-180" : ""}`}
                />
              </motion.button>

              <AnimatePresence>
                {showDaily && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2.5">
                      {data.nextGen.dailyUpdates.map((u, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05, type: "spring", stiffness: 160 }}
                          className="flex items-center justify-between gap-3 rounded-xl border border-rose-100 bg-[#FFFDFD] px-5 py-3.5 text-base hover:border-rose-200 transition"
                        >
                          <div className="flex items-center gap-3">
                            {u.completed ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                            ) : (
                              <Circle className="h-5 w-5 text-rose-300 shrink-0" />
                            )}
                            <span className={u.completed ? "text-[#3B1122] font-semibold" : "text-[#7C525E]"}>
                              {u.topicDone}
                            </span>
                          </div>
                          <span className="text-sm font-bold text-[#FF2E63] shrink-0">{u.date}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </TiltCard>
        </motion.section>

        {/* 7. STARTUPS */}
        <motion.section
          id="startups"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={Rocket} index="06 // VENTURES" title="Startups" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {data.startups.map((s, i) => (
              <TiltCard key={i} className="rounded-3xl p-7 sm:p-8 space-y-3.5">
                <div className="relative flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#3B1122] group-hover:text-[#FF2E63] transition">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-[#FF6B2B]">{s.tagline}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold shrink-0 ${
                      s.working
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-rose-50 text-[#7C525E] border border-rose-100"
                    }`}
                  >
                    {s.working && <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}
                    {s.working ? "Active / Working" : "Paused / Past"}
                  </span>
                </div>
                <p className="relative text-base text-[#7C525E] leading-relaxed">{s.description}</p>
                {s.whatILearnt && (
                  <p className="relative text-sm sm:text-base text-[#4A1525] bg-[#FFF8F9] rounded-xl p-4 border border-rose-100">
                    <span className="font-bold text-[#FF2E63]">What I Learnt:</span> {s.whatILearnt}
                  </p>
                )}
                {s.extraThings?.filter(Boolean).length > 0 && (
                  <ul className="relative list-disc list-inside text-sm text-[#7C525E] space-y-1">
                    {s.extraThings.filter(Boolean).map((ex, idx) => (
                      <li key={idx}>{ex}</li>
                    ))}
                  </ul>
                )}
                <div className="relative flex flex-wrap gap-5 pt-1 text-sm font-bold">
                  {s.links
                    ?.filter((l) => l.url)
                    .map((l, idx) => (
                      <motion.a
                        key={idx}
                        whileHover={{ x: 3 }}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#FF2E63] hover:underline"
                      >
                        {l.label || "Visit"} <ArrowUpRight className="h-4 w-4" />
                      </motion.a>
                    ))}
                </div>
              </TiltCard>
            ))}
          </motion.div>
        </motion.section>

        {/* 8. ACHIEVEMENTS */}
        <motion.section
          id="achievements"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={Award} index="07 // RECOGNITION" title="Achievements & Certificates" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {data.achievements.map((a, i) => (
              <TiltCard key={i} className="rounded-3xl p-7 space-y-2.5">
                <h3 className="relative text-lg sm:text-xl font-extrabold text-[#3B1122] group-hover:text-[#FF2E63] leading-snug transition">
                  {a.name}
                </h3>
                <p className="relative text-sm sm:text-base text-[#7C525E] leading-relaxed">{a.description}</p>
                {a.extra && <p className="relative text-xs sm:text-sm font-bold text-[#FF6B2B]">{a.extra}</p>}
                {a.link && (
                  <motion.a
                    whileHover={{ x: 3 }}
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    className="relative inline-flex items-center gap-1 text-sm font-bold text-[#FF2E63] hover:underline pt-1"
                  >
                    Verify / View <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                )}
              </TiltCard>
            ))}
          </motion.div>
        </motion.section>

        {/* 9. SOCIAL */}
        <motion.section
          id="social"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="scroll-mt-36 space-y-7"
        >
          <SectionHeader icon={Link} index="08 // NETWORK" title="Socials" />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  whileHover={{ y: -6, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center justify-center gap-2.5 rounded-2xl p-5 text-base font-bold text-[#3B1122] hover:text-[#FF2E63] ${glassCard}`}
                >
                  <Icon className="relative h-5 w-5 text-[#FF2E63] transition-transform duration-300 group-hover:scale-125" />
                  <span className="relative">{item.name}</span>
                </motion.a>
              );
            })}
          </div>
        </motion.section>

        {/* 10. CONTACT */}
        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="scroll-mt-36"
        >
          <TiltCard className="grid gap-8 rounded-3xl p-8 sm:p-10 lg:grid-cols-2">
            <div className="relative space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F3] border border-rose-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF2E63]">
                <Mail className="h-4 w-4" /> Contact Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3B1122] leading-tight">
                Let&apos;s connect.
              </h2>
              <p className="text-base text-[#7C525E] leading-relaxed">
                Drop your message below—mobile number is optional. Everything lands directly in my admin inbox.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="relative space-y-4">
              <input
                type="text"
                required
                maxLength={100}
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-rose-100 bg-[#FFFDFD] px-5 py-3.5 text-base text-[#3B1122] placeholder:text-[#A37B87] outline-none focus:border-[#FF2E63] focus:ring-2 focus:ring-rose-200/60 transition"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="email"
                  required
                  maxLength={150}
                  placeholder="Your Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-rose-100 bg-[#FFFDFD] px-5 py-3.5 text-base text-[#3B1122] placeholder:text-[#A37B87] outline-none focus:border-[#FF2E63] focus:ring-2 focus:ring-rose-200/60 transition"
                />
                <input
                  type="tel"
                  maxLength={25}
                  placeholder="Mobile (Optional)"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full rounded-xl border border-rose-100 bg-[#FFFDFD] px-5 py-3.5 text-base text-[#3B1122] placeholder:text-[#A37B87] outline-none focus:border-[#FF2E63] focus:ring-2 focus:ring-rose-200/60 transition"
                />
              </div>
              <textarea
                required
                rows={4}
                maxLength={2000}
                placeholder="Your Message *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-rose-100 bg-[#FFFDFD] px-5 py-3.5 text-base text-[#3B1122] placeholder:text-[#A37B87] outline-none focus:border-[#FF2E63] focus:ring-2 focus:ring-rose-200/60 transition"
              />
              <Magnetic>
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: "0 14px 30px -6px rgba(255,46,99,0.4)" }}
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-rose-500/25 hover:opacity-95 disabled:opacity-50 transition"
                >
                  <Send className="h-5 w-5" /> {status === "sending" ? "Sending..." : "Send Message"}
                </motion.button>
              </Magnetic>
              {status === "sent" && <p className="text-base font-semibold text-emerald-600">Message sent!</p>}
              {status === "error" && (
                <p className="text-base font-semibold text-[#FF2E63]">
                  Failed to send. Check Firestore rules.
                </p>
              )}
            </form>
          </TiltCard>
        </motion.section>
      </main>

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF2E63] to-[#FF6B2B] text-white shadow-xl shadow-rose-500/30"
          >
            <ChevronDown className="h-6 w-6 rotate-180" />
          </motion.button>
        )}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-rose-100 py-9 text-center text-sm text-[#8A5A67]">
        © {new Date().getFullYear()} {data.about.name} • Built with Next.js, Framer Motion & Firebase
      </footer>
    </div>
  );
}