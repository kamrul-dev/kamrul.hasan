"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaGithub, FaExternalLinkAlt, FaCloud, FaCodeBranch, FaCogs, FaChartLine } from "react-icons/fa";
import { projects } from "@/data/projects";

const filters = [
    { name: "all", label: "All Projects", icon: null },
    { name: "cloud", label: "Cloud Native", icon: <FaCloud /> },
    { name: "cicd", label: "CI / CD", icon: <FaCodeBranch /> },
    { name: "automation", label: "Automation", icon: <FaCogs /> },
    { name: "monitoring", label: "Monitoring", icon: <FaChartLine /> },
];

export function Projects() {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredProjects = projects.filter(
        (project) => activeFilter === "all" || project.category.includes(activeFilter)
    );

    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            {/* Vibrant Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent" />

            {/* Floating Background Elements */}
            <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-[120px] -z-10 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-400/10 to-orange-400/10 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full border border-blue-200 mb-6"
                    >
                        <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse" />
                        <span className="text-sm font-semibold text-blue-600">Portfolio Showcase</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        Recent <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Explore some of my best work in Cloud Computing, DevOps, and Automation.
                    </p>
                </motion.div>

                {/* Stunning Nav Tabs */}
                <div className="flex justify-center mb-16 overflow-x-auto pb-4 no-scrollbar">
                    <div className="inline-flex p-2 bg-white/60 backdrop-blur-md border border-white/40 rounded-full shadow-lg gap-2">
                        {filters.map((filter) => (
                            <button
                                key={filter.name}
                                onClick={() => setActiveFilter(filter.name)}
                                className={`
                                    relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2
                                    ${activeFilter === filter.name
                                        ? "text-white shadow-md transform scale-105"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/50"
                                    }
                                `}
                            >
                                {activeFilter === filter.name && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-full"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-2">
                                    {filter.icon} {filter.label}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Animated Grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.slug}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                            >
                                <Card className="h-full glass-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group border-0 ring-1 ring-white/40 overflow-hidden flex flex-col">
                                    {/* Image Container with Overlay */}
                                    <div className="relative h-40 overflow-hidden">
                                        <div className={`absolute inset-0 bg-gradient-to-b ${project.color} opacity-20 z-10`} />
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />

                                        {/* Featured Badge */}
                                        {project.featured && (
                                            <div className="absolute top-3 left-3 z-20">
                                                <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 border-0 shadow-lg text-white">Featured</Badge>
                                            </div>
                                        )}

                                        {/* Hover Action Buttons */}
                                        <div className="absolute inset-0 bg-black/60 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                                            <Button asChild size="icon" variant="outline" className="rounded-full bg-white text-black hover:bg-primary hover:text-white border-0">
                                                <Link href={project.links.demo}>
                                                    <FaExternalLinkAlt />
                                                </Link>
                                            </Button>
                                            <Button asChild size="icon" variant="outline" className="rounded-full bg-white text-black hover:bg-primary hover:text-white border-0">
                                                <Link href={project.links.repo}>
                                                    <FaGithub />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>

                                    <CardContent className="p-5 flex-grow flex flex-col">
                                        <div className="mb-3">
                                            <h3 className="text-lg font-bold text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-1 mb-1">{project.title}</h3>
                                            <div className={`h-1 w-12 bg-gradient-to-r ${project.color} rounded-full`} />
                                        </div>

                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed flex-grow">
                                            {project.description}
                                        </p>

                                        <div className="space-y-4 mt-auto">
                                            {/* Tech Stack Pills */}
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.technologies.slice(0, 3).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-secondary/50 text-secondary-foreground border border-secondary"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.technologies.length > 3 && (
                                                    <span className="px-2 py-1 text-[10px] font-bold rounded-md bg-secondary/30 text-muted-foreground">
                                                        +{project.technologies.length - 3}
                                                    </span>
                                                )}
                                            </div>

                                            <Link
                                                href={`/projects/${project.slug}`}
                                                className="inline-flex items-center text-sm font-semibold text-primary hover:gap-2 transition-all group/link"
                                            >
                                                View Case Study
                                                <FaArrowRight className="ml-1 text-xs transition-transform group-hover/link:translate-x-1" />
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <Button variant="outline" size="lg" className="rounded-full border-2 hover:bg-primary/5 hover:border-primary px-8">
                        View All Projects on GitHub <FaGithub className="ml-2" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
