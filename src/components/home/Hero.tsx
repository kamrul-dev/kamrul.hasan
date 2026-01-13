"use client";

import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter, FaDev, FaAws, FaDocker, FaJenkins, FaGitAlt, FaLinux, FaPython } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Hero() {
    const techIcons = [
        { icon: FaAws, title: "AWS" },
        { icon: FaDocker, title: "Docker" },
        { icon: FaJenkins, title: "Jenkins" },
        { icon: FaGitAlt, title: "Git" },
        { icon: FaLinux, title: "Linux" },
        { icon: FaPython, title: "Python" },
    ];

    return (
        <section id="home" className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden mesh-gradient">
            {/* Floating Glow Orbs */}
            <div className="absolute top-20 right-20 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            Hi, I'm <span className="gradient-text">Kamrul Hasan</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-semibold text-accent">
                            DevOps Engineer & Cloud Specialist
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-xl">
                            Building scalable, reliable, and secure infrastructure with CI/CD pipelines and cloud
                            technologies.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                                <Link href="#contact">Contact Me</Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="border-primary/50 hover:bg-primary/10">
                                <Link href="#projects">View Projects</Link>
                            </Button>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Link
                                href="https://github.com/kamrul-dev"
                                target="_blank"
                                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                            >
                                <FaGithub />
                            </Link>
                            <Link
                                href="https://www.linkedin.com/in/kamrul-dev/"
                                target="_blank"
                                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                            >
                                <FaLinkedin />
                            </Link>
                            <Link
                                href="#"
                                target="_blank"
                                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                            >
                                <FaTwitter />
                            </Link>
                            <Link
                                href="https://dev.to/kamruldev"
                                target="_blank"
                                className="text-2xl text-muted-foreground hover:text-primary transition-colors"
                            >
                                <FaDev />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image and Tech Icons */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative flex flex-col items-center"
                    >
                        <div className="relative w-80 h-80 mb-8">
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-primary animate-spin-slow" style={{ padding: '4px' }} />
                            <Image
                                src="/assests/images/profile.jpg"
                                alt="Profile Image"
                                fill
                                className="rounded-full object-cover border-4 border-background shadow-2xl shadow-primary/30"
                                priority
                            />
                        </div>

                        <div className="flex gap-4 bg-card px-6 py-4 rounded-full shadow-lg">
                            {techIcons.map((tech, index) => (
                                <motion.div
                                    key={tech.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    whileHover={{ scale: 1.2, y: -8 }}
                                    className="text-3xl text-primary cursor-pointer"
                                    title={tech.title}
                                >
                                    <tech.icon />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
