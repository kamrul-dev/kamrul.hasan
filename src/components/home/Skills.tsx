"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";
import { FaCloud, FaDocker, FaCogs, FaChartLine, FaServer, FaShieldAlt } from "react-icons/fa";
import { useEffect, useState } from "react";

interface Skill {
    name: string;
    level: number;
}

interface SkillCategory {
    title: string;
    icon: React.ReactNode;
    gradient: string;
    bgGradient: string;
    iconBg: string;
    skills: Skill[];
}

const skillCategories: SkillCategory[] = [
    {
        title: "Cloud Platforms",
        icon: <FaCloud />,
        gradient: "from-blue-500 to-cyan-400",
        bgGradient: "from-blue-500/10 to-cyan-400/10",
        iconBg: "bg-gradient-to-br from-blue-500 to-cyan-400",
        skills: [
            { name: "AWS", level: 90 },
            { name: "Azure", level: 75 },
            { name: "Google Cloud", level: 70 },
        ],
    },
    {
        title: "Containerization",
        icon: <FaDocker />,
        gradient: "from-violet-500 to-purple-500",
        bgGradient: "from-violet-500/10 to-purple-500/10",
        iconBg: "bg-gradient-to-br from-violet-500 to-purple-500",
        skills: [
            { name: "Docker", level: 95 },
            { name: "Kubernetes", level: 85 },
            { name: "Helm", level: 80 },
        ],
    },
    {
        title: "CI/CD & Automation",
        icon: <FaCogs />,
        gradient: "from-pink-500 to-rose-500",
        bgGradient: "from-pink-500/10 to-rose-500/10",
        iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
        skills: [
            { name: "Jenkins", level: 90 },
            { name: "GitHub Actions", level: 85 },
            { name: "Ansible", level: 75 },
        ],
    },
    {
        title: "Monitoring & Logging",
        icon: <FaChartLine />,
        gradient: "from-emerald-500 to-teal-500",
        bgGradient: "from-emerald-500/10 to-teal-500/10",
        iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
        skills: [
            { name: "Prometheus", level: 80 },
            { name: "Grafana", level: 85 },
            { name: "ELK Stack", level: 70 },
        ],
    },
    {
        title: "Infrastructure",
        icon: <FaServer />,
        gradient: "from-amber-500 to-orange-500",
        bgGradient: "from-amber-500/10 to-orange-500/10",
        iconBg: "bg-gradient-to-br from-amber-500 to-orange-500",
        skills: [
            { name: "Terraform", level: 85 },
            { name: "Linux", level: 90 },
            { name: "Networking", level: 75 },
        ],
    },
    {
        title: "Security",
        icon: <FaShieldAlt />,
        gradient: "from-red-500 to-pink-500",
        bgGradient: "from-red-500/10 to-pink-500/10",
        iconBg: "bg-gradient-to-br from-red-500 to-pink-500",
        skills: [
            { name: "DevSecOps", level: 80 },
            { name: "Vault", level: 75 },
            { name: "IAM", level: 85 },
        ],
    },
];

function SkillBar({ skill, gradient, inView }: { skill: Skill; gradient: string; inView: boolean }) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        if (inView) {
            const timer = setTimeout(() => setWidth(skill.level), 200);
            return () => clearTimeout(timer);
        }
    }, [inView, skill.level]);

    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span className="font-medium text-foreground">{skill.name}</span>
                <span className="font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent">{skill.level}%</span>
            </div>
            <div className="h-2.5 bg-secondary/50 rounded-full overflow-hidden backdrop-blur-sm">
                <motion.div
                    className={`h-full bg-gradient-to-r ${gradient} rounded-full relative`}
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/40 rounded-full" />
                </motion.div>
            </div>
        </div>
    );
}

export function Skills() {
    const [inView, setInView] = useState(false);

    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            {/* Stunning Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-violet-50/50" />

            {/* Floating Orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-300/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-emerald-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'radial-gradient(circle, #7c3aed 1px, transparent 1px)',
                backgroundSize: '30px 30px'
            }} />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onViewportEnter={() => setInView(true)}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500/10 to-pink-500/10 rounded-full border border-violet-200 mb-6"
                    >
                        <span className="w-2 h-2 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full animate-pulse" />
                        <span className="text-sm font-semibold text-violet-600">Technical Expertise</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        DevOps <span className="gradient-text">Skills</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Mastering the tools and technologies that power modern infrastructure
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 40, rotateX: -15 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <motion.div
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <Card className={`h-full glass-card hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-opacity-50 relative overflow-hidden group`}>
                                    {/* Card Glow Effect */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                    {/* Top Gradient Line */}
                                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient}`} />

                                    <CardHeader className="relative z-10 pb-2">
                                        <div className="flex items-center gap-4">
                                            {/* Icon with Glow */}
                                            <motion.div
                                                whileHover={{ rotate: 360, scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                                className={`w-14 h-14 rounded-2xl ${category.iconBg} flex items-center justify-center text-white text-2xl shadow-lg`}
                                                style={{ boxShadow: `0 8px 30px -5px rgba(124, 58, 237, 0.3)` }}
                                            >
                                                {category.icon}
                                            </motion.div>
                                            <div>
                                                <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                                                <div className={`h-0.5 w-12 bg-gradient-to-r ${category.gradient} rounded-full mt-1`} />
                                            </div>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-4 relative z-10">
                                        {category.skills.map((skill, skillIndex) => (
                                            <motion.div
                                                key={skill.name}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.3 + skillIndex * 0.1 }}
                                            >
                                                <SkillBar skill={skill} gradient={category.gradient} inView={inView} />
                                            </motion.div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {[
                        { value: "50+", label: "Tools Mastered", gradient: "from-blue-500 to-cyan-400" },
                        { value: "100+", label: "Projects Completed", gradient: "from-violet-500 to-purple-500" },
                        { value: "5+", label: "Years Experience", gradient: "from-pink-500 to-rose-500" },
                        { value: "10+", label: "Certifications", gradient: "from-amber-500 to-orange-500" },
                    ].map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            whileHover={{ scale: 1.05 }}
                            className="glass-card p-6 rounded-2xl text-center"
                        >
                            <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                                {stat.value}
                            </div>
                            <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
