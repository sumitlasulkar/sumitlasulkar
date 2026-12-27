"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { doc, getDoc, setDoc, collection, getDocs, deleteDoc, updateDoc, orderBy, query } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";
import { DEFAULT_PORTFOLIO, PortfolioData } from "@/lib/defaultPortfolio";
import { Terminal, Save, LogOut, Plus, Trash2, Check, MailOpen, ArrowLeft } from "lucide-react";

const ADMIN_EMAIL = "sumit.lasulkar4u@gmail.com"; // <-- Match your Firestore rules

type Tab = "about" | "education" | "skills" | "projects" | "experience" | "nextGen" | "startups" | "achievements" | "socials" | "inbox";
type Message = { id: string; name: string; email: string; mobile?: string; message: string; read: boolean };

const TABS: { id: Tab; label: string }[] = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "nextGen", label: "Next-Gen" },
  { id: "startups", label: "Startups" },
  { id: "achievements", label: "Achievements" },
  { id: "socials", label: "Socials" },
  { id: "inbox", label: "Inbox" },
];

const inp = "w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400";

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<Tab>("about");
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO);
  const [messages, setMessages] = useState<Message[]>([]);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => onAuthStateChanged(auth, (u) => { setUser(u); setChecking(false); }), []);

  const isAdmin = user?.email === ADMIN_EMAIL;

  const loadAll = async () => {
    const [pSnap, mSnap] = await Promise.all([
      getDoc(doc(db, "portfolio", "content")),
      getDocs(query(collection(db, "messages"), orderBy("createdAt", "desc"))),
    ]);
    if (pSnap.exists()) setData({ ...DEFAULT_PORTFOLIO, ...(pSnap.data() as Partial<PortfolioData>) });
    setMessages(mSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Message, "id">) })));
  };

  useEffect(() => { if (isAdmin) loadAll(); }, [isAdmin]);

  const handleSave = async () => {
    setSaving(true);
    setSavedMsg("");
    try {
      await setDoc(doc(db, "portfolio", "content"), data);
      setSavedMsg("Saved live!");
      setTimeout(() => setSavedMsg(""), 2500);
    } catch (err) {
      console.error(err);
      setSavedMsg("Save failed.");
    } finally {
      setSaving(false);
    }
  };

  if (checking) return <div className="min-h-screen bg-[#05050a] flex items-center justify-center text-sm text-neutral-400">Checking auth...</div>;

  if (!user || !isAdmin) {
    return (
      <main className="min-h-screen bg-[#05050a] bg-cyber-grid text-neutral-100 flex items-center justify-center p-6">
        <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white"><Terminal className="h-6 w-6" /></div>
          <h1 className="text-xl font-bold">Portfolio CMS</h1>
          {user && !isAdmin && <p className="text-xs text-red-400">Signed in as {user.email} (Not authorized)</p>}
          <button onClick={() => signInWithPopup(auth, googleProvider)} className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-3 text-sm font-semibold text-white">Sign in with Google</button>
          <a href="/" className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-cyan-300"><ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio</a>
        </div>
      </main>
    );
  }

  const unread = messages.filter((m) => !m.read).length;

  return (
    <main className="min-h-screen bg-[#05050a] bg-cyber-grid text-neutral-100 p-4 sm:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="sticky top-3 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#090914]/90 px-5 py-3.5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <a href="/" className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white"><Terminal className="h-4 w-4" /></a>
            <div>
              <h1 className="text-base font-bold text-white">Portfolio CMS</h1>
              <p className="text-[11px] text-neutral-400">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {savedMsg && <span className="text-xs font-medium text-cyan-400">{savedMsg}</span>}
            {tab !== "inbox" && (
              <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50">
                <Save className="h-3.5 w-3.5" /> {saving ? "Saving..." : "Save All"}
              </button>
            )}
            <button onClick={() => signOut(auth)} className="rounded-xl border border-white/10 bg-white/5 p-2 text-neutral-400 hover:text-red-300"><LogOut className="h-4 w-4" /></button>
          </div>
        </header>

        <div className="flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${tab === t.id ? "bg-white text-neutral-950" : "border border-white/10 bg-white/[0.03] text-neutral-300 hover:border-cyan-400/40"}`}>
              {t.label} {t.id === "inbox" && unread > 0 ? `(${unread})` : ""}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl space-y-5">
          {tab === "about" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={inp} placeholder="Name" value={data.about.name} onChange={(e) => setData({ ...data, about: { ...data.about, name: e.target.value } })} />
              <input className={inp} placeholder="SGPA / CGPA" value={data.about.sgpa} onChange={(e) => setData({ ...data, about: { ...data.about, sgpa: e.target.value } })} />
              <textarea rows={3} className={`sm:col-span-2 ${inp}`} placeholder="About Bio" value={data.about.about} onChange={(e) => setData({ ...data, about: { ...data.about, about: e.target.value } })} />
              <input className={inp} placeholder="Focus Areas" value={data.about.focusAreas} onChange={(e) => setData({ ...data, about: { ...data.about, focusAreas: e.target.value } })} />
              <input className={inp} placeholder="Resume PDF URL (e.g., /resume.pdf or Drive link)" value={data.about.resumeUrl} onChange={(e) => setData({ ...data, about: { ...data.about, resumeUrl: e.target.value } })} />
            </div>
          )}

          {tab === "education" && (
            <div className="space-y-4">
              {data.education.map((edu, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
                  <input className={inp} placeholder="Degree Name" value={edu.degreeName} onChange={(e) => { const a = [...data.education]; a[i].degreeName = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={inp} placeholder="Percentage / CGPA" value={edu.percentage} onChange={(e) => { const a = [...data.education]; a[i].percentage = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={inp} placeholder="College Name" value={edu.collegeName} onChange={(e) => { const a = [...data.education]; a[i].collegeName = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={inp} placeholder="University Name" value={edu.universityName} onChange={(e) => { const a = [...data.education]; a[i].universityName = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={inp} placeholder="Start Year" value={edu.startYear} onChange={(e) => { const a = [...data.education]; a[i].startYear = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={inp} placeholder="End Year" value={edu.endYear} onChange={(e) => { const a = [...data.education]; a[i].endYear = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={`sm:col-span-2 ${inp}`} placeholder="Things Learned" value={edu.thingsLearned} onChange={(e) => { const a = [...data.education]; a[i].thingsLearned = e.target.value; setData({ ...data, education: a }); }} />
                  <input className={inp} placeholder="Additional Note (optional)" value={edu.additionalNote} onChange={(e) => { const a = [...data.education]; a[i].additionalNote = e.target.value; setData({ ...data, education: a }); }} />
                  <button onClick={() => setData({ ...data, education: data.education.filter((_, idx) => idx !== i) })} className="justify-self-end rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-400">Remove</button>
                </div>
              ))}
              <button onClick={() => setData({ ...data, education: [...data.education, { degreeName: "", percentage: "", collegeName: "", universityName: "", thingsLearned: "", startYear: "", endYear: "", additionalNote: "" }] })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Education</button>
            </div>
          )}

          {tab === "skills" && (
            <div className="space-y-4">
              {data.skills.map((grp, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-3">
                  <input className={`sm:col-span-2 ${inp}`} placeholder="Main Skill Header" value={grp.mainSkillHeader} onChange={(e) => { const a = [...data.skills]; a[i].mainSkillHeader = e.target.value; setData({ ...data, skills: a }); }} />
                  <input type="number" min={0} max={100} className={inp} placeholder="Greatness %" value={grp.percentage} onChange={(e) => { const a = [...data.skills]; a[i].percentage = Number(e.target.value); setData({ ...data, skills: a }); }} />
                  <input className={`sm:col-span-2 ${inp}`} placeholder="Sub-skills (comma separated)" value={grp.subSkills.join(", ")} onChange={(e) => { const a = [...data.skills]; a[i].subSkills = e.target.value.split(",").map((s) => s.trim()); setData({ ...data, skills: a }); }} />
                  <button onClick={() => setData({ ...data, skills: data.skills.filter((_, idx) => idx !== i) })} className="justify-self-end rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-400">Remove</button>
                </div>
              ))}
              <button onClick={() => setData({ ...data, skills: [...data.skills, { mainSkillHeader: "", subSkills: [], percentage: 80 }] })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Skill Group</button>
            </div>
          )}

          {tab === "projects" && (
            <div className="space-y-4">
              {data.projects.map((p, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
                  <input className={inp} placeholder="Project Name" value={p.name} onChange={(e) => { const a = [...data.projects]; a[i].name = e.target.value; setData({ ...data, projects: a }); }} />
                  <input className={inp} placeholder="Tagline" value={p.tagline} onChange={(e) => { const a = [...data.projects]; a[i].tagline = e.target.value; setData({ ...data, projects: a }); }} />
                  <textarea rows={2} className={`sm:col-span-2 ${inp}`} placeholder="Description" value={p.description} onChange={(e) => { const a = [...data.projects]; a[i].description = e.target.value; setData({ ...data, projects: a }); }} />
                  <input className={`sm:col-span-2 ${inp}`} placeholder="Tech Stack (comma separated)" value={p.techStack.join(", ")} onChange={(e) => { const a = [...data.projects]; a[i].techStack = e.target.value.split(",").map((s) => s.trim()); setData({ ...data, projects: a }); }} />
                  <input className={inp} placeholder="Start Date" value={p.startDate} onChange={(e) => { const a = [...data.projects]; a[i].startDate = e.target.value; setData({ ...data, projects: a }); }} />
                  <input className={inp} placeholder="End Date" value={p.endDate} onChange={(e) => { const a = [...data.projects]; a[i].endDate = e.target.value; setData({ ...data, projects: a }); }} />
                  <input className={inp} placeholder="Git (Code) Link" value={p.gitLink} onChange={(e) => { const a = [...data.projects]; a[i].gitLink = e.target.value; setData({ ...data, projects: a }); }} />
                  <input className={inp} placeholder="Project Live Link" value={p.projectLink} onChange={(e) => { const a = [...data.projects]; a[i].projectLink = e.target.value; setData({ ...data, projects: a }); }} />
                  {[0, 1].map((idx) => (
                    <div key={idx} className="grid grid-cols-2 gap-2">
                      <input className={inp} placeholder={`Extra Link ${idx + 1} Label`} value={p.extraLinks?.[idx]?.label || ""} onChange={(e) => { const a = [...data.projects]; if (!a[i].extraLinks) a[i].extraLinks = [{ label: "", url: "" }, { label: "", url: "" }]; a[i].extraLinks[idx] = { ...a[i].extraLinks[idx], label: e.target.value }; setData({ ...data, projects: a }); }} />
                      <input className={inp} placeholder={`Extra Link ${idx + 1} URL`} value={p.extraLinks?.[idx]?.url || ""} onChange={(e) => { const a = [...data.projects]; if (!a[i].extraLinks) a[i].extraLinks = [{ label: "", url: "" }, { label: "", url: "" }]; a[i].extraLinks[idx] = { ...a[i].extraLinks[idx], url: e.target.value }; setData({ ...data, projects: a }); }} />
                    </div>
                  ))}
                  <input className={`sm:col-span-2 ${inp}`} placeholder="Extra Note (anything you want)" value={p.extraNote} onChange={(e) => { const a = [...data.projects]; a[i].extraNote = e.target.value; setData({ ...data, projects: a }); }} />
                  <button onClick={() => setData({ ...data, projects: data.projects.filter((_, idx) => idx !== i) })} className="sm:col-span-2 justify-self-end rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-400">Remove Project</button>
                </div>
              ))}
              <button onClick={() => setData({ ...data, projects: [{ name: "", tagline: "", description: "", techStack: [], startDate: "", endDate: "", gitLink: "", projectLink: "", extraLinks: [{ label: "", url: "" }, { label: "", url: "" }], extraNote: "" }, ...data.projects] })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Project</button>
            </div>
          )}

          {tab === "experience" && (
            <div className="space-y-4">
              {data.experience.map((exp, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
                  <input className={inp} placeholder="Role / Name" value={exp.name} onChange={(e) => { const a = [...data.experience]; a[i].name = e.target.value; setData({ ...data, experience: a }); }} />
                  <input className={inp} placeholder="Company Name" value={exp.companyName} onChange={(e) => { const a = [...data.experience]; a[i].companyName = e.target.value; setData({ ...data, experience: a }); }} />
                  <input className={inp} placeholder="Location" value={exp.location} onChange={(e) => { const a = [...data.experience]; a[i].location = e.target.value; setData({ ...data, experience: a }); }} />
                  <div className="grid grid-cols-2 gap-2">
                    <input className={inp} placeholder="Start Date" value={exp.startDate} onChange={(e) => { const a = [...data.experience]; a[i].startDate = e.target.value; setData({ ...data, experience: a }); }} />
                    <input className={inp} placeholder="End Date" value={exp.endDate} onChange={(e) => { const a = [...data.experience]; a[i].endDate = e.target.value; setData({ ...data, experience: a }); }} />
                  </div>
                  <textarea rows={2} className={`sm:col-span-2 ${inp}`} placeholder="Description" value={exp.description} onChange={(e) => { const a = [...data.experience]; a[i].description = e.target.value; setData({ ...data, experience: a }); }} />
                  <input className={inp} placeholder="Extra Section (optional)" value={exp.extraSection} onChange={(e) => { const a = [...data.experience]; a[i].extraSection = e.target.value; setData({ ...data, experience: a }); }} />
                  <button onClick={() => setData({ ...data, experience: data.experience.filter((_, idx) => idx !== i) })} className="justify-self-end rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-400">Remove</button>
                </div>
              ))}
              <button onClick={() => setData({ ...data, experience: [{ name: "", companyName: "", location: "", startDate: "", endDate: "", description: "", extraSection: "" }, ...data.experience] })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Experience</button>
            </div>
          )}

          {tab === "nextGen" && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <input className={`sm:col-span-2 ${inp}`} placeholder="Series Name" value={data.nextGen.name} onChange={(e) => setData({ ...data, nextGen: { ...data.nextGen, name: e.target.value } })} />
                <textarea rows={3} className={`sm:col-span-2 ${inp}`} placeholder="Description" value={data.nextGen.description} onChange={(e) => setData({ ...data, nextGen: { ...data.nextGen, description: e.target.value } })} />
                <input className={inp} placeholder="YouTube Link" value={data.nextGen.ytLink} onChange={(e) => setData({ ...data, nextGen: { ...data.nextGen, ytLink: e.target.value } })} />
                <input className={inp} placeholder="GitHub Link" value={data.nextGen.gitLink} onChange={(e) => setData({ ...data, nextGen: { ...data.nextGen, gitLink: e.target.value } })} />
              </div>
              <div className="space-y-2 pt-3 border-t border-white/10">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Daily Updates Tracker</h3>
                {data.nextGen.dailyUpdates.map((u, i) => (
                  <div key={i} className="flex flex-wrap sm:flex-nowrap items-center gap-2 rounded-xl border border-white/10 bg-black/20 p-3">
                    <input type="checkbox" checked={u.completed} onChange={(e) => { const a = [...data.nextGen.dailyUpdates]; a[i].completed = e.target.checked; setData({ ...data, nextGen: { ...data.nextGen, dailyUpdates: a } }); }} className="h-4 w-4 accent-cyan-500" />
                    <input type="date" className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white" value={u.date} onChange={(e) => { const a = [...data.nextGen.dailyUpdates]; a[i].date = e.target.value; setData({ ...data, nextGen: { ...data.nextGen, dailyUpdates: a } }); }} />
                    <input className={inp} placeholder="Topic Done" value={u.topicDone} onChange={(e) => { const a = [...data.nextGen.dailyUpdates]; a[i].topicDone = e.target.value; setData({ ...data, nextGen: { ...data.nextGen, dailyUpdates: a } }); }} />
                    <button onClick={() => setData({ ...data, nextGen: { ...data.nextGen, dailyUpdates: data.nextGen.dailyUpdates.filter((_, idx) => idx !== i) } })} className="rounded-lg bg-red-500/10 p-2 text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
                <button onClick={() => setData({ ...data, nextGen: { ...data.nextGen, dailyUpdates: [{ date: new Date().toISOString().slice(0, 10), topicDone: "", completed: false }, ...data.nextGen.dailyUpdates] } })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Daily Update</button>
              </div>
            </div>
          )}

          {tab === "startups" && (
            <div className="space-y-4">
              {data.startups.map((s, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
                  <input className={inp} placeholder="Startup Name" value={s.name} onChange={(e) => { const a = [...data.startups]; a[i].name = e.target.value; setData({ ...data, startups: a }); }} />
                  <input className={inp} placeholder="Tagline" value={s.tagline} onChange={(e) => { const a = [...data.startups]; a[i].tagline = e.target.value; setData({ ...data, startups: a }); }} />
                  <label className="sm:col-span-2 flex items-center gap-2 text-xs text-neutral-300">
                    <input type="checkbox" checked={s.working} onChange={(e) => { const a = [...data.startups]; a[i].working = e.target.checked; setData({ ...data, startups: a }); }} className="h-4 w-4 accent-emerald-500" />
                    Currently Working / Active
                  </label>
                  <textarea rows={2} className={`sm:col-span-2 ${inp}`} placeholder="Description" value={s.description} onChange={(e) => { const a = [...data.startups]; a[i].description = e.target.value; setData({ ...data, startups: a }); }} />
                  <textarea rows={2} className={`sm:col-span-2 ${inp}`} placeholder="What I Learnt" value={s.whatILearnt} onChange={(e) => { const a = [...data.startups]; a[i].whatILearnt = e.target.value; setData({ ...data, startups: a }); }} />
                  {[0, 1].map((idx) => (
                    <div key={idx} className="grid grid-cols-2 gap-2">
                      <input className={inp} placeholder={`Link ${idx + 1} Label`} value={s.links?.[idx]?.label || ""} onChange={(e) => { const a = [...data.startups]; if (!a[i].links) a[i].links = [{ label: "", url: "" }, { label: "", url: "" }]; a[i].links[idx] = { ...a[i].links[idx], label: e.target.value }; setData({ ...data, startups: a }); }} />
                      <input className={inp} placeholder={`Link ${idx + 1} URL`} value={s.links?.[idx]?.url || ""} onChange={(e) => { const a = [...data.startups]; if (!a[i].links) a[i].links = [{ label: "", url: "" }, { label: "", url: "" }]; a[i].links[idx] = { ...a[i].links[idx], url: e.target.value }; setData({ ...data, startups: a }); }} />
                    </div>
                  ))}
                  {[0, 1].map((idx) => (
                    <input key={idx} className={inp} placeholder={`Extra Thing ${idx + 1}`} value={s.extraThings?.[idx] || ""} onChange={(e) => { const a = [...data.startups]; if (!a[i].extraThings) a[i].extraThings = ["", ""]; a[i].extraThings[idx] = e.target.value; setData({ ...data, startups: a }); }} />
                  ))}
                  <button onClick={() => setData({ ...data, startups: data.startups.filter((_, idx) => idx !== i) })} className="sm:col-span-2 justify-self-end rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-400">Remove Startup</button>
                </div>
              ))}
              <button onClick={() => setData({ ...data, startups: [...data.startups, { name: "", tagline: "", working: true, description: "", whatILearnt: "", links: [{ label: "", url: "" }, { label: "", url: "" }], extraThings: ["", ""] }] })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Startup</button>
            </div>
          )}

          {tab === "achievements" && (
            <div className="space-y-4">
              {data.achievements.map((a, i) => (
                <div key={i} className="grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2">
                  <input className={inp} placeholder="Achievement Name" value={a.name} onChange={(e) => { const arr = [...data.achievements]; arr[i].name = e.target.value; setData({ ...data, achievements: arr }); }} />
                  <input className={inp} placeholder="Link (optional)" value={a.link} onChange={(e) => { const arr = [...data.achievements]; arr[i].link = e.target.value; setData({ ...data, achievements: arr }); }} />
                  <textarea rows={2} className={`sm:col-span-2 ${inp}`} placeholder="Description" value={a.description} onChange={(e) => { const arr = [...data.achievements]; arr[i].description = e.target.value; setData({ ...data, achievements: arr }); }} />
                  <input className={inp} placeholder="Extra (Date / ID / Issuer)" value={a.extra} onChange={(e) => { const arr = [...data.achievements]; arr[i].extra = e.target.value; setData({ ...data, achievements: arr }); }} />
                  <button onClick={() => setData({ ...data, achievements: data.achievements.filter((_, idx) => idx !== i) })} className="justify-self-end rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-400">Remove</button>
                </div>
              ))}
              <button onClick={() => setData({ ...data, achievements: [{ name: "", description: "", link: "", extra: "" }, ...data.achievements] })} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 px-4 py-2 text-xs font-semibold text-cyan-300"><Plus className="h-3.5 w-3.5" /> Add Achievement</button>
            </div>
          )}

          {tab === "socials" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <input className={inp} placeholder="GitHub URL" value={data.socials.github} onChange={(e) => setData({ ...data, socials: { ...data.socials, github: e.target.value } })} />
              <input className={inp} placeholder="LinkedIn URL" value={data.socials.linkedin} onChange={(e) => setData({ ...data, socials: { ...data.socials, linkedin: e.target.value } })} />
              <input className={inp} placeholder="YouTube URL" value={data.socials.youtube} onChange={(e) => setData({ ...data, socials: { ...data.socials, youtube: e.target.value } })} />
              <input className={inp} placeholder="Instagram URL" value={data.socials.instagram} onChange={(e) => setData({ ...data, socials: { ...data.socials, instagram: e.target.value } })} />
              <input className={inp} placeholder="X / Twitter URL" value={data.socials.twitter} onChange={(e) => setData({ ...data, socials: { ...data.socials, twitter: e.target.value } })} />
            </div>
          )}

          {tab === "inbox" && (
            <div className="space-y-3">
              {messages.length === 0 ? (
                <p className="text-center text-sm text-neutral-500 py-10">No messages yet.</p>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className={`rounded-2xl border p-4 space-y-2 ${m.read ? "border-white/10 bg-black/20" : "border-cyan-500/40 bg-cyan-500/[0.06]"}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-white">{m.name}</span>{" "}
                        <span className="text-xs text-cyan-300">({m.email})</span>
                        {m.mobile && <span className="ml-2 text-xs text-violet-300">• {m.mobile}</span>}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={async () => { await updateDoc(doc(db, "messages", m.id), { read: !m.read }); loadAll(); }} className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs">
                          {m.read ? <MailOpen className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />} {m.read ? "Unread" : "Read"}
                        </button>
                        <button onClick={async () => { await deleteDoc(doc(db, "messages", m.id)); loadAll(); }} className="inline-flex items-center gap-1 rounded-lg bg-red-500/10 px-2.5 py-1 text-xs text-red-400">
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-neutral-300 whitespace-pre-wrap">{m.message}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}