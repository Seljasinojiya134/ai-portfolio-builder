"use client";
import { useState } from "react";
import { db } from "../../lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        username: "",
        name: "",
        role: "",
        skills: "",
        bio: "",
        projectTitle: "",
        projectDesc: "",
        projectLink: "",
        github: "",
        linkedin: "",
    });

    const handleAIEnhance = async () => {
        if (!form.bio) return alert("Pehla thodu rough bio lakho!");
        setLoading(true);
        const res = await fetch("/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ rawBio: form.bio, role: form.role, skills: form.skills }),
        });
        const data = await res.json();
        if (data.enhancedBio) setForm({ ...form, bio: data.enhancedBio });
        setLoading(false);
    };

    const handlePublish = async (e) => {
        e.preventDefault();
        if (!form.username) return alert("Unique username nakho (e.g. selja-dev)");
        setSaving(true);
        const cleanUsername = form.username.toLowerCase().replace(/[^a-z0-9-]/g, "");
        await setDoc(doc(db, "portfolios", cleanUsername), form);
        setSaving(false);
        router.push(`/p/${cleanUsername}`);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white py-10 px-4">
            <form onSubmit={handlePublish} className="max-w-2xl mx-auto bg-slate-900 p-8 rounded-2xl border border-slate-800 space-y-4">
                <h2 className="text-2xl font-bold mb-2">Build Your Live Portfolio</h2>

                <div>
                    <label className="text-sm text-slate-400">Portfolio URL Username (No spaces)</label>
                    <input required placeholder="e.g. selja-patel" className="w-full p-3 rounded bg-slate-800 border border-slate-700 mt-1"
                        onChange={(e) => setForm({ ...form, username: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input required placeholder="Full Name" className="p-3 rounded bg-slate-800 border border-slate-700"
                        onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input required placeholder="Target Role (e.g. Frontend Developer)" className="p-3 rounded bg-slate-800 border border-slate-700"
                        onChange={(e) => setForm({ ...form, role: e.target.value })} />
                </div>

                <input required placeholder="Skills (comma separated: React, Next.js, Figma)" className="w-full p-3 rounded bg-slate-800 border border-slate-700"
                    onChange={(e) => setForm({ ...form, skills: e.target.value })} />

                <div>
                    <textarea required rows="4" placeholder="Write 2-3 rough lines about yourself..." className="w-full p-3 rounded bg-slate-800 border border-slate-700"
                        value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
                    <button type="button" onClick={handleAIEnhance} disabled={loading}
                        className="mt-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm font-medium">
                        {loading ? "AI Writing..." : "✨ Enhance Bio with Gemini AI"}
                    </button>
                </div>

                <h3 className="text-lg font-semibold pt-2">Featured Project</h3>
                <input required placeholder="Project Title" className="w-full p-3 rounded bg-slate-800 border border-slate-700"
                    onChange={(e) => setForm({ ...form, projectTitle: e.target.value })} />
                <textarea required rows="2" placeholder="Project Description" className="w-full p-3 rounded bg-slate-800 border border-slate-700"
                    onChange={(e) => setForm({ ...form, projectDesc: e.target.value })} />
                <input placeholder="Live Project URL (https://...)" className="w-full p-3 rounded bg-slate-800 border border-slate-700"
                    onChange={(e) => setForm({ ...form, projectLink: e.target.value })} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input placeholder="GitHub Profile URL" className="p-3 rounded bg-slate-800 border border-slate-700"
                        onChange={(e) => setForm({ ...form, github: e.target.value })} />
                    <input placeholder="LinkedIn Profile URL" className="p-3 rounded bg-slate-800 border border-slate-700"
                        onChange={(e) => setForm({ ...form, linkedin: e.target.value })} />
                </div>

                <button type="submit" disabled={saving}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 py-3 rounded-xl font-bold text-lg mt-4">
                    {saving ? "Publishing..." : "🚀 Publish & View Live Portfolio"}
                </button>
            </form>
        </div>
    );
}
