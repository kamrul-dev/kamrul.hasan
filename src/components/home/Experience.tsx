"use client";

import { motion } from "framer-motion";
import { FaBriefcase, FaRocket, FaServer, FaCheckCircle } from "react-icons/fa";

interface ExperienceItem {
    period: string;
    title: string;
    company: string;
    icon: React.ReactNode;
    color: string;
    responsibilities: string[];
}

const experiences: ExperienceItem[] = [
    {
        period: "2021 - Present",
        title: "Senior DevOps Engineer",
        company: "Tech Company Inc.",
        icon: <FaRocket />,
        color: "from-violet-500 to-purple-600",
        responsibilities: [
            "Designed and implemented CI/CD pipelines reducing deployment time by 60%",
            "Migrated monolithic architecture to microservices using Kubernetes",
            "Implemented infrastructure as code with Terraform, reducing provisioning time by 80%",
            "Established monitoring with Prometheus & Grafana",
        ],
    },
    {
        period: "2018 - 2021",
        title: "DevOps Engineer",
        company: "Software Solutions Ltd.",
        icon: <FaBriefcase />,
        color: "from-pink-500 to-rose-600",
        responsibilities: [
            "Automated deployment processes using Jenkins & Ansible",
            "Containerized applications with Docker, improving scalability",
            "Implemented AWS cloud infrastructure, reducing costs by 30%",
            "Established security best practices across infrastructure",
        ],
    },
    {
        period: "2016 - 2018",
        title: "Systems Administrator",
        company: "IT Services Company",
        icon: <FaServer />,
        color: "from-amber-500 to-orange-600",
        responsibilities: [
            "Managed Linux servers and network infrastructure",
            "Automated tasks with Bash & Python scripts",
            "Implemented backup & disaster recovery solutions",
            "Provided technical support and troubleshooting",
        ],
    },
];

export function Experience() {
    return (
        <section id="experience" className="py-20 relative overflow-hidden">
            {/* Stunning Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-pink-50 to-amber-50" />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-200/40 rounded-full blur-3xl" />
            <div className="absolute top-1/2 right-0 w-64 h-64 bg-amber-200/40 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500/10 to-pink-500/10 rounded-full border border-violet-200 mb-6"
                    >
                        <span className="w-2 h-2 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full animate-pulse" />
                        <span className="text-sm font-semibold text-violet-600">Career Journey</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Work <span className="gradient-text">Experience</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        My professional journey in DevOps and cloud engineering
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto relative">
                    {/* Animated Timeline Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 md:-ml-0.5">
                        <div className="h-full w-full bg-gradient-to-b from-violet-500 via-pink-500 to-amber-500 rounded-full" />
                    </div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="relative"
                            >
                                {/* Timeline Icon */}
                                <div className={`absolute left-8 md:left-1/2 top-6 w-12 h-12 -ml-6 md:-ml-6 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center text-white text-xl shadow-lg shadow-primary/30 z-10 ring-4 ring-white`}>
                                    {exp.icon}
                                </div>

                                <div className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                                    <motion.div
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/30"
                                    >
                                        {/* Period Badge */}
                                        <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${exp.color} text-white rounded-full text-sm font-bold mb-4 shadow-lg`}>
                                            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                            {exp.period}
                                        </div>

                                        {/* Title & Company */}
                                        <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                                        <h4 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                                            <span className="w-8 h-0.5 bg-gradient-to-r from-primary to-accent" />
                                            {exp.company}
                                        </h4>

                                        {/* Responsibilities */}
                                        <ul className="space-y-3">
                                            {exp.responsibilities.map((resp, i) => (
                                                <motion.li
                                                    key={i}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: 0.3 + i * 0.1 }}
                                                    className="text-muted-foreground flex items-start gap-3"
                                                >
                                                    <FaCheckCircle className={`text-transparent bg-gradient-to-r ${exp.color} bg-clip-text mt-1 flex-shrink-0`} style={{ WebkitBackgroundClip: 'text' }} />
                                                    <span className="text-sm leading-relaxed">{resp}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
