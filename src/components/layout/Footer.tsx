"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaEnvelope,
    FaHeart,
    FaRocket,
    FaMapMarkerAlt,
    FaPhone,
    FaArrowUp,
    FaMedium,
    FaDocker,
    FaAws
} from "react-icons/fa";
import { SiKubernetes, SiTerraform } from "react-icons/si";

const socialLinks = [
    { icon: FaGithub, href: "https://github.com", label: "GitHub", color: "hover:text-gray-900" },
    { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn", color: "hover:text-blue-600" },
    { icon: FaTwitter, href: "https://twitter.com", label: "Twitter", color: "hover:text-sky-500" },
    { icon: FaMedium, href: "https://medium.com", label: "Medium", color: "hover:text-gray-800" },
];

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const services = [
    { label: "Cloud Architecture", href: "#" },
    { label: "CI/CD Pipelines", href: "#" },
    { label: "Kubernetes Setup", href: "#" },
    { label: "Infrastructure as Code", href: "#" },
    { label: "DevSecOps", href: "#" },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-violet-950/10" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

            {/* Floating Background Elements */}
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-violet-500/10 to-pink-500/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-tl from-blue-500/10 to-cyan-500/10 rounded-full blur-[100px] -z-10" />

            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-16 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-all" />
                                <div className="relative bg-gradient-to-br from-violet-600 to-pink-600 p-2.5 rounded-xl">
                                    <FaRocket className="text-white text-lg" />
                                </div>
                            </div>
                            <div>
                                <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                                    DevOps Portfolio
                                </span>
                            </div>
                        </Link>

                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Building scalable, secure, and automated cloud infrastructure.
                            Passionate about DevOps, Cloud Computing, and modern development practices.
                        </p>

                        {/* Tech Stack Icons */}
                        <div className="flex gap-3 mb-6">
                            <div className="p-2 bg-white/80 rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-110">
                                <FaAws className="text-xl text-orange-500" />
                            </div>
                            <div className="p-2 bg-white/80 rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-110">
                                <SiKubernetes className="text-xl text-blue-600" />
                            </div>
                            <div className="p-2 bg-white/80 rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-110">
                                <FaDocker className="text-xl text-blue-500" />
                            </div>
                            <div className="p-2 bg-white/80 rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-110">
                                <SiTerraform className="text-xl text-violet-600" />
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.label}
                                    href={social.href}
                                    className={`p-3 bg-white/80 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-1 text-muted-foreground ${social.color}`}
                                    aria-label={social.label}
                                >
                                    <social.icon className="text-lg" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-gradient-to-r from-violet-600 to-pink-600 rounded-full" />
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-muted-foreground hover:text-violet-600 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-px bg-violet-600 group-hover:w-3 transition-all" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-gradient-to-r from-pink-600 to-orange-500 rounded-full" />
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.label}>
                                    <Link
                                        href={service.href}
                                        className="text-muted-foreground hover:text-pink-600 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-0 h-px bg-pink-600 group-hover:w-3 transition-all" />
                                        {service.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter & Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
                            Stay Updated
                        </h3>

                        <p className="text-muted-foreground text-sm mb-4">
                            Subscribe to get the latest DevOps tips and insights.
                        </p>

                        <form className="space-y-3 mb-6">
                            <div className="relative">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="pr-12 h-12 rounded-xl"
                                />
                                <Button
                                    type="submit"
                                    size="icon"
                                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg h-9 w-9"
                                >
                                    <FaEnvelope />
                                </Button>
                            </div>
                        </form>

                        {/* Contact Info */}
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <div className="p-2 bg-violet-100 rounded-lg">
                                    <FaMapMarkerAlt className="text-violet-600" />
                                </div>
                                <span>Dhaka, Bangladesh</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <div className="p-2 bg-pink-100 rounded-lg">
                                    <FaEnvelope className="text-pink-600" />
                                </div>
                                <span>contact@example.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <div className="p-2 bg-cyan-100 rounded-lg">
                                    <FaPhone className="text-cyan-600" />
                                </div>
                                <span>+880 1XXX-XXXXXX</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-violet-200/50">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-muted-foreground text-sm text-center md:text-left">
                            &copy; {currentYear} <span className="font-semibold text-foreground">Kamrul Hasan</span>. All rights reserved.
                        </p>

                        <p className="text-muted-foreground text-sm flex items-center gap-2">
                            Made with <FaHeart className="text-red-500 animate-pulse" /> and lots of ☕
                        </p>

                        {/* Scroll to Top Button */}
                        <button
                            onClick={scrollToTop}
                            className="group p-3 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl text-white shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-110 transition-all duration-300"
                            aria-label="Scroll to top"
                        >
                            <FaArrowUp className="group-hover:-translate-y-0.5 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Decorative Wave */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />
        </footer>
    );
}
