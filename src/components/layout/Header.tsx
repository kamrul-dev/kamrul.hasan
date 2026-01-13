"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
    FaHome,
    FaBars,
    FaTimes,
    FaUser,
    FaCode,
    FaBriefcase,
    FaProjectDiagram,
    FaBlog,
    FaCertificate,
    FaEnvelope,
    FaRocket
} from "react-icons/fa";

const navItems = [
    { href: "#home", label: "Home", icon: FaHome, color: "from-violet-500 to-purple-600" },
    { href: "#about", label: "About", icon: FaUser, color: "from-pink-500 to-rose-600" },
    { href: "#skills", label: "Skills", icon: FaCode, color: "from-cyan-500 to-blue-600" },
    { href: "#experience", label: "Experience", icon: FaBriefcase, color: "from-amber-500 to-orange-600" },
    { href: "#projects", label: "Projects", icon: FaProjectDiagram, color: "from-emerald-500 to-teal-600" },
    { href: "#blogs", label: "Blogs", icon: FaBlog, color: "from-fuchsia-500 to-pink-600" },
    { href: "#certificates", label: "Certificates", icon: FaCertificate, color: "from-indigo-500 to-violet-600" },
    { href: "#contact", label: "Contact", icon: FaEnvelope, color: "from-rose-500 to-red-600" },
];

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Detect active section
            const sections = navItems.map(item => item.href.replace('#', '')).filter(id => id !== '/certificates');
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 150) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-none ${scrolled
                ? 'py-2 bg-white/70 backdrop-blur-xl shadow-lg shadow-purple-500/10'
                : 'py-4 bg-gradient-to-r from-white/40 via-purple-50/40 to-pink-50/40 backdrop-blur-md'
                }`}
        >
            {/* Animated gradient line at top */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-600 via-pink-500 via-50% to-amber-500 animate-gradient-x"></div>

            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-orange-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

            <nav className="container mx-auto px-4 flex items-center justify-between relative">
                {/* Logo with animated gradient */}
                <Link
                    href="/"
                    className="group relative flex items-center gap-2 text-2xl font-bold tracking-wide"
                >
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"></div>
                        <div className="relative bg-gradient-to-br from-violet-600 to-pink-600 p-2 rounded-xl transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                            <FaRocket className="text-white text-lg" />
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline">
                        <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent font-extrabold">
                            DevOps
                        </span>
                        <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 bg-clip-text text-transparent font-bold sm:ml-1">
                            Portfolio
                        </span>
                    </div>
                    {/* Sparkle effect */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300"></div>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden lg:flex items-center gap-1">
                    {navItems.map((item, index) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.href.replace('#', '') ||
                            (item.href === '/certificates' && activeSection === 'certificates');

                        return (
                            <li key={item.href} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                                <Link
                                    href={item.href}
                                    className={`group relative flex items-center gap-1.5 px-3 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${isActive
                                        ? 'text-white'
                                        : 'text-gray-700 hover:text-gray-900'
                                        }`}
                                >
                                    {/* Active/Hover background */}
                                    <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${isActive
                                        ? `bg-gradient-to-r ${item.color} shadow-lg shadow-purple-500/25`
                                        : 'bg-transparent group-hover:bg-gray-100/80'
                                        }`}></div>

                                    {/* Icon with color */}
                                    <span className={`relative z-10 transition-all duration-300 ${isActive
                                        ? 'text-white'
                                        : `bg-gradient-to-r ${item.color} bg-clip-text text-transparent group-hover:scale-110`
                                        }`}>
                                        <Icon className={`text-sm ${isActive ? 'text-white' : ''}`} style={!isActive ? { color: 'inherit' } : {}} />
                                    </span>

                                    {/* Label */}
                                    <span className="relative z-10">{item.label}</span>

                                    {/* Hover indicator dot */}
                                    <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gradient-to-r ${item.color} transition-all duration-300 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100'
                                        }`}></span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden relative group p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 blur-lg"></div>
                    <div className={`relative z-10 p-2 rounded-xl transition-all duration-300 ${mobileMenuOpen
                        ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white rotate-90'
                        : 'bg-gray-100 text-gray-700 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-pink-600 group-hover:text-white'
                        }`}>
                        {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                    </div>
                </button>

                {/* Mobile Navigation */}
                <div className={`absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-out ${mobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="bg-white/90 backdrop-blur-xl shadow-xl shadow-purple-500/10 mx-4 mt-2 rounded-2xl overflow-hidden border-none">
                        {/* Gradient border */}
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-pink-500/20 pointer-events-none"></div>

                        <ul className="relative py-4 px-2">
                            {navItems.map((item, index) => {
                                const Icon = item.icon;
                                const isActive = activeSection === item.href.replace('#', '');

                                return (
                                    <li
                                        key={item.href}
                                        className="animate-slide-in"
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        <Link
                                            href={item.href}
                                            className={`group flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-300 ${isActive
                                                ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                                                : 'text-gray-700 hover:bg-gray-100/80'
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {/* Icon container */}
                                            <div className={`relative p-2 rounded-lg transition-all duration-300 ${isActive
                                                ? 'bg-white/20'
                                                : `bg-gradient-to-br ${item.color} bg-opacity-10`
                                                }`}>
                                                <Icon className={`text-lg transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-white' : 'text-white'
                                                    }`} />
                                            </div>

                                            {/* Label */}
                                            <span className="font-medium">{item.label}</span>

                                            {/* Arrow indicator */}
                                            <span className={`ml-auto transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                                                }`}>
                                                →
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Bottom gradient accent */}
                        <div className="h-1 bg-gradient-to-r from-violet-600 via-pink-500 to-amber-500"></div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
