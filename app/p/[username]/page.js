"use client";
import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db } from "../../../lib/firebase";
import { doc, getDoc } from "firebase/firestore";

function PortfolioContent() {
    const { username } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPortfolio() {
            if (!username) return;
            const docSnap = await getDoc(doc(db, "portfolios", username));
            if (docSnap.exists()) {
                setData(docSnap.data());
            }
            setLoading(false);
        }
        fetchPortfolio();
    }, [username]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                Loading Portfolio...
            </div>
        );
    }

    if (!data) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                Portfolio Not Found
            </div>
        );
    }

    const skillList = data.skills ? data.skills.split(",") : [];

    return (
        <div className="min-h-screen bg-slate-950 text-white py-16 px-6">
            <div className="max-w-3xl mx-auto space-y-10">
                {/* Header */}
                <header className="border-b border-slate-800 pb-8">
                    <h1 className="text-4xl font-bold">{data.name}</h1>
                    <p className="text-xl text-purple-400 mt-1">{data.role}</p>
                    <p className="text-slate-300 mt-4 leading-relaxed">{data.bio}</p>
                    <div className="flex gap-4 mt-6">
                        {data.github && (
                            <a href={data.github} target="_blank" className="bg-slate-800 px-4 py-2 rounded-lg text-sm hover:bg-slate-700">
                                GitHub
                            </a>
                        )}
                        {data.linkedin && (
                            <a href={data.linkedin} target="_blank" className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                                LinkedIn
                            </a>
                        )}
                    </div>
                </header>

                {/* Skills */}
                <section>
                    <h2 className="text-xl font-semibold mb-4 text-slate-200">Technical Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {skillList.map((skill, i) => (
                            <span key={i} className="bg-purple-600/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full text-sm">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Featured Project */}
                <section>
                    <h2 className="text-xl font-semibold mb-4 text-slate-200">Featured Project</h2>
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                        <h3 className="text-lg font-bold text-white">{data.projectTitle}</h3>
                        <p className="text-slate-400 mt-2">{data.projectDesc}</p>
                        {data.projectLink && (
                            <a href={data.projectLink} target="_blank" className="inline-block mt-4 text-purple-400 hover:underline text-sm">
                                View Live Project →
                            </a>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}

export default function PortfolioPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Loading...</div>}>
            <PortfolioContent />
        </Suspense>
    );
}
