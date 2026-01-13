"use client";

import { motion } from "framer-motion";
import { FaPython, FaJs, FaJava, FaCode, FaTerminal, FaDatabase, FaPhp, FaLaravel, FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiGo, SiTypescript, SiGnubash, SiNextdotjs, SiTailwindcss, SiRadixui } from "react-icons/si";
import { useState } from "react";

const languages = [
    {
        name: "JavaScript",
        icon: <FaJs />,
        level: 95,
        color: "#F7DF1E",
        gradient: "from-yellow-400 to-yellow-600",
        desc: "Interactive & Dynamic Web",
        snippet: "console.log('Hello World');"
    },
    {
        name: "TypeScript",
        icon: <SiTypescript />,
        level: 90,
        color: "#3178C6",
        gradient: "from-blue-600 to-indigo-600",
        desc: "Type-Safe Development",
        snippet: "const type: Safe = true;"
    },
    {
        name: "Next.js",
        icon: <SiNextdotjs />,
        level: 92,
        color: "#000000",
        gradient: "from-slate-700 to-slate-900",
        desc: "React Framework for Prod",
        snippet: "export default function Page() {}"
    },
    {
        name: "React.js",
        icon: <FaReact />,
        level: 90,
        color: "#61DAFB",
        gradient: "from-cyan-400 to-blue-500",
        desc: "Component-Based UI",
        snippet: "const App = () => <div />;"
    },
    {
        name: "Python",
        icon: <FaPython />,
        level: 95,
        color: "#3776AB",
        gradient: "from-blue-500 to-yellow-400",
        desc: "Automation, AI, & Backend",
        snippet: "def automate_everything():"
    },
    {
        name: "Golang",
        icon: <SiGo />,
        level: 85,
        color: "#00ADD8",
        gradient: "from-cyan-500 to-blue-600",
        desc: "High Performance Services",
        snippet: "func main() { go run() }"
    },
    {
        name: "PHP",
        icon: <FaPhp />,
        level: 80,
        color: "#777BB4",
        gradient: "from-indigo-400 to-purple-500",
        desc: "Server-Side Scripting",
        snippet: "<?php echo 'Hello'; ?>"
    },
    {
        name: "Laravel",
        icon: <FaLaravel />,
        level: 85,
        color: "#FF2D20",
        gradient: "from-red-500 to-rose-600",
        desc: "PHP Web Framework",
        snippet: "Route::get('/', function () {});"
    },
    {
        name: "Bash / Shell",
        icon: <SiGnubash />,
        level: 80,
        color: "#4EAA25",
        gradient: "from-green-500 to-emerald-600",
        desc: "Scripting & Linux Admin",
        snippet: "#!/bin/bash"
    },
    {
        name: "HTML5 & CSS3",
        icon: <div className="flex gap-1"><FaHtml5 /><FaCss3Alt /></div>,
        level: 98,
        color: "#E34F26",
        gradient: "from-orange-500 to-blue-500",
        desc: "Semantic Structure & Style",
        snippet: "<div class='style'></div>"
    },
    {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        level: 95,
        color: "#06B6D4",
        gradient: "from-cyan-400 to-teal-500",
        desc: "Utility-First CSS Framework",
        snippet: "class='flex justify-center'"
    },
    {
        name: "Shadcn/UI",
        icon: <SiRadixui />,
        level: 90,
        color: "#000000",
        gradient: "from-zinc-600 to-zinc-900",
        desc: "Accessible Component Library",
        snippet: "<Button variant='outline'>"
    },
];

const features = ["Object Oriented", "Functional", "Async Programming", "System Design", "Clean Architecture", "RESTful APIs", "GraphQL"];

export function ProgrammingSkills() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section className="py-24 relative overflow-hidden bg-white/30 backdrop-blur-sm">
            {/* Coding Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }}
            />

            {/* Floating Code Symbols */}
            <div className="absolute top-20 right-10 text-9xl text-violet-500/5 font-mono pointer-events-none rotate-12">{`{}`}</div>
            <div className="absolute bottom-20 left-10 text-9xl text-pink-500/5 font-mono pointer-events-none -rotate-12">{`</>`}</div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600/10 to-indigo-600/10 rounded-full border border-violet-200 mb-6">
                        <FaCode className="text-violet-600" />
                        <span className="text-sm font-bold text-violet-700">Programming & Tech Stack</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Technical <span className="gradient-text">mastery</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
                        Fluency in multiple paradigms allowing for versatile and efficient problem solving across the full stack.
                    </p>
                </motion.div>

                {/* Main Grid Display */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {languages.map((lang, index) => (
                        <motion.div
                            key={lang.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="relative group h-full"
                        >
                            <div className="h-full glass-card p-5 rounded-2xl border-2 border-white/50 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden flex flex-col">
                                {/* Gradient Background on Hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${lang.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                <div className="flex items-center justify-between mb-4">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${lang.gradient} text-white text-2xl shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                                        {lang.icon}
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-foreground/80 font-mono">{lang.level}%</div>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{lang.name}</h3>
                                <p className="text-muted-foreground text-sm mb-4 font-medium line-clamp-1">{lang.desc}</p>

                                {/* Code Snippet Box */}
                                <div className="mt-auto bg-slate-900 rounded-lg p-3 font-mono text-[10px] text-green-400 overflow-hidden relative group-hover:shadow-inner transition-all border border-slate-800">
                                    <div className="absolute top-0 right-0 p-1 opacity-50"><FaTerminal /></div>
                                    <span className="opacity-70 text-slate-500 mr-2">$</span>
                                    {lang.snippet}
                                    <span className="animate-pulse">_</span>
                                </div>

                                {/* Progress Bar */}
                                <div className="mt-4 h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${lang.level}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className={`h-full bg-gradient-to-r ${lang.gradient}`}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Feature Tags */}
                <div className="mt-16 flex flex-wrap justify-center gap-4">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="px-6 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all cursor-default shadow-sm hover:shadow-lg hover:scale-105"
                        >
                            {feature}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
