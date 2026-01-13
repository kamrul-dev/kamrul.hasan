"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FaDownload, FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaCertificate, FaCode, FaRocket, FaHeart } from "react-icons/fa";

const infoItems = [
    { icon: <FaEnvelope />, label: "Email", value: "kamrul.hasan.swe@gmail.com", color: "from-blue-500 to-cyan-400" },
    { icon: <FaMapMarkerAlt />, label: "Location", value: "Dhaka, Bangladesh", color: "from-pink-500 to-rose-500" },
    { icon: <FaBriefcase />, label: "Experience", value: "5+ Years", color: "from-violet-500 to-purple-500" },
    { icon: <FaCertificate />, label: "Certifications", value: "AWS, K8s & More", color: "from-amber-500 to-orange-500" },
];

const passions = [
    { icon: <FaCode />, text: "Clean Code" },
    { icon: <FaRocket />, text: "Innovation" },
    { icon: <FaHeart />, text: "Open Source" },
];

export function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            {/* Stunning Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50/50 via-pink-50/30 to-amber-50/50" />

            {/* Floating Orbs */}
            <div className="absolute top-20 right-20 w-80 h-80 bg-violet-300/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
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
                        <span className="text-sm font-semibold text-violet-600">Get To Know Me</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        About <span className="gradient-text">Me</span>
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Decorative Elements */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl -z-10 animate-pulse" />
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full -z-10 animate-pulse" style={{ animationDelay: '1s' }} />

                        {/* Main Image Container */}
                        <div className="relative">
                            {/* Gradient Border Frame */}
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-500 via-pink-500 to-amber-500 rounded-3xl p-1">
                                <div className="w-full h-full bg-white rounded-3xl" />
                            </div>

                            <div className="relative p-2">
                                <Image
                                    src="/assests/images/about.jpg"
                                    alt="About Image"
                                    width={500}
                                    height={600}
                                    className="rounded-3xl object-cover shadow-2xl"
                                />

                                {/* Floating Badge */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    className="absolute -bottom-6 -right-6 glass-card px-6 py-4 rounded-2xl shadow-xl"
                                >
                                    <div className="text-3xl font-bold gradient-text">5+</div>
                                    <div className="text-sm text-muted-foreground">Years of Experience</div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {/* Title & Description */}
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-2">
                                <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                                    DevOps Professional
                                </span>
                            </h3>
                            <h4 className="text-xl text-muted-foreground mb-4">with Cloud Expertise</h4>

                            <div className="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    With over <span className="text-foreground font-semibold">5 years of experience</span> in DevOps practices,
                                    I specialize in designing and implementing <span className="text-primary font-semibold">CI/CD pipelines</span>,
                                    infrastructure as code, and cloud solutions that drive efficiency and reliability.
                                </p>
                                <p>
                                    My approach combines technical expertise with a deep understanding of development and
                                    operations workflows to <span className="text-accent font-semibold">bridge gaps and accelerate delivery</span>.
                                </p>
                            </div>
                        </div>

                        {/* Info Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            {infoItems.map((item, index) => (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.03, y: -3 }}
                                    className="glass-card p-4 rounded-xl group cursor-pointer"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</div>
                                            <div className="text-sm font-semibold text-foreground">{item.value}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Passions */}
                        <div className="flex flex-wrap gap-3">
                            {passions.map((passion, index) => (
                                <motion.div
                                    key={passion.text}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                    whileHover={{ scale: 1.1 }}
                                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500/10 to-pink-500/10 rounded-full border border-violet-200"
                                >
                                    <span className="text-primary">{passion.icon}</span>
                                    <span className="text-sm font-medium text-foreground">{passion.text}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button size="lg" className="bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 shadow-lg shadow-violet-500/25">
                                    <FaDownload className="mr-2" />
                                    Download Resume
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button size="lg" variant="outline" className="border-2 border-violet-300 hover:bg-violet-50 hover:border-violet-400">
                                    <FaEnvelope className="mr-2" />
                                    Contact Me
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
