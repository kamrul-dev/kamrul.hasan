"use client";

import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FaDocker, FaServer, FaRocket, FaCodeBranch, FaClock, FaCalendarAlt, FaArrowRight, FaBookReader } from "react-icons/fa";

interface Blog {
    title: string;
    description: string;
    link: string;
    date: string;
    readTime: string;
    category: string;
    icon: React.ReactNode;
    color: string;
    imageGradient: string;
}

const blogs: Blog[] = [
    {
        title: "Check Docker Installation Details",
        description: "Learn how to verify and inspect your Docker installation, check versions, and validate configuration settings.",
        link: "https://dev.to/kamruldev",
        date: "Jan 12, 2024",
        readTime: "5 min read",
        category: "Containerization",
        icon: <FaDocker />,
        color: "text-blue-500",
        imageGradient: "from-blue-500 to-cyan-400"
    },
    {
        title: "Kubernetes Best Practices",
        description: "Essential best practices for managing Kubernetes clusters in production, including security and resource limits.",
        link: "https://dev.to/kamruldev",
        date: "Dec 28, 2023",
        readTime: "8 min read",
        category: "Orchestration",
        icon: <FaServer />,
        color: "text-violet-500",
        imageGradient: "from-violet-500 to-purple-500"
    },
    {
        title: "CI/CD Pipeline Optimization",
        description: "Advanced tips and tricks to optimize your Jenkins and GitHub Actions pipelines for faster and more reliable deployments.",
        link: "https://dev.to/kamruldev",
        date: "Dec 15, 2023",
        readTime: "6 min read",
        category: "DevOps",
        icon: <FaRocket />,
        color: "text-pink-500",
        imageGradient: "from-pink-500 to-rose-500"
    },
    {
        title: "IaC with Terraform",
        description: "A comprehensive guide to managing infrastructure using Terraform, from basic state management to advanced modules.",
        link: "https://dev.to/kamruldev",
        date: "Nov 30, 2023",
        readTime: "10 min read",
        category: "Infrastructure",
        icon: <FaCodeBranch />,
        color: "text-amber-500",
        imageGradient: "from-amber-500 to-orange-500"
    },
];

export function Blogs() {
    return (
        <section id="blogs" className="py-24 relative overflow-hidden">
            {/* Stunning Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50" />

            {/* Floating Orbs */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1.5s' }} />

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)',
                backgroundSize: '40px 40px'
            }} />

            <div className="container mx-auto px-4 relative z-10">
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
                        <span className="text-sm font-semibold text-violet-600">Technical Writing</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        My <span className="gradient-text">Blogs</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Sharing my knowledge and experiences in DevOps, Cloud Computing, and Software Engineering.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full glass-card hover:shadow-2xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 flex flex-col group overflow-hidden border-2 border-white/50">
                                {/* Blog Image Placeholder with Gradient & Icon */}
                                <div className={`h-32 bg-gradient-to-br ${blog.imageGradient} relative overflow-hidden group-hover:scale-105 transition-transform duration-500`}>
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-5xl text-white opacity-80 drop-shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                                            {blog.icon}
                                        </div>
                                    </div>
                                    {/* Category Badge */}
                                    <div className="absolute top-3 left-3">
                                        <Badge className="bg-white/90 text-foreground hover:bg-white shadow-md backdrop-blur-md border-0 text-xs px-2 py-0.5">
                                            {blog.category}
                                        </Badge>
                                    </div>
                                </div>

                                <CardHeader className="p-4 pb-2">
                                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                                        <div className="flex items-center gap-1.5">
                                            <FaCalendarAlt className="text-primary/70" />
                                            <span>{blog.date}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <FaClock className="text-primary/70" />
                                            <span>{blog.readTime}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors line-clamp-1">
                                        {blog.title}
                                    </h3>
                                </CardHeader>

                                <CardContent className="p-4 pt-1 flex-grow">
                                    <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                                        {blog.description}
                                    </p>
                                </CardContent>

                                <CardFooter className="p-4 pt-0 mt-auto">
                                    <Button asChild variant="ghost" className="w-full justify-between hover:bg-primary/5 group/btn rounded-lg h-9 text-sm px-2">
                                        <Link href={blog.link} target="_blank">
                                            <span className="font-semibold text-primary text-xs uppercase tracking-wide">Read Article</span>
                                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-white transition-all">
                                                <FaArrowRight className="text-[10px] transform group-hover/btn:-rotate-45 transition-transform" />
                                            </div>
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <Button asChild variant="outline" size="lg" className="rounded-full border-2 hover:bg-primary/5 hover:border-primary gap-2">
                        <Link href="https://dev.to/kamruldev" target="_blank">
                            <FaBookReader />
                            View All Articles
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
