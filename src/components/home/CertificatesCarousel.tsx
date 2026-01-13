"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaAward, FaExternalLinkAlt, FaCertificate } from "react-icons/fa";

interface Certificate {
    name: string;
    issuer: string;
    date: string;
    image: string;
    link: string;
    color: string;
}

const certificates: Certificate[] = [
    {
        name: "Windows Server Administration",
        issuer: "Microsoft",
        date: "2023",
        image: "/assests/images/certificates/1.server_administration.png",
        link: "#",
        color: "from-blue-600 to-cyan-500"
    },
    {
        name: "Ethical Hacking & AWS Security",
        issuer: "EC-Council / AWS",
        date: "2023",
        image: "/assests/images/certificates/17.ceh_aws.jpg",
        link: "#",
        color: "from-orange-500 to-red-500"
    },
    {
        name: "Cyber Security Masterclass",
        issuer: "Udemy",
        date: "2022",
        image: "/assests/images/certificates/14.masterclass_on_cyber.png",
        link: "#",
        color: "from-green-500 to-emerald-600"
    },
    {
        name: "Node.js Essential Training",
        issuer: "LinkedIn Learning",
        date: "2022",
        image: "/assests/images/certificates/11.node_js_essential.png",
        link: "#",
        color: "from-green-600 to-lime-500"
    },
    {
        name: "TypeScript Essential Training",
        issuer: "LinkedIn Learning",
        date: "2022",
        image: "/assests/images/certificates/9.learning_typescript.png",
        link: "#",
        color: "from-blue-500 to-indigo-500"
    },
    {
        name: "MySQL Database Administration",
        issuer: "Oracle",
        date: "2021",
        image: "/assests/images/certificates/6.mysql_db_admin.png",
        link: "#",
        color: "from-orange-400 to-amber-500"
    },
    {
        name: "Active Directory Configuration",
        issuer: "Microsoft",
        date: "2021",
        image: "/assests/images/certificates/2.configure_AD.png",
        link: "#",
        color: "from-blue-700 to-sky-600"
    }
];

export function CertificatesCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [visibleItems, setVisibleItems] = useState(1);

    // Responsive visible items
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setVisibleItems(3);
            else if (window.innerWidth >= 768) setVisibleItems(2);
            else setVisibleItems(1);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextSlide = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % certificates.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
    };

    const getVisibleCertificates = () => {
        let items = [];
        for (let i = 0; i < visibleItems; i++) {
            items.push(certificates[(currentIndex + i) % certificates.length]);
        }
        return items;
    };

    return (
        <section id="certificates" className="py-24 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/30 to-transparent" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent opacity-50" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-full border border-amber-200 mb-6">
                        <FaAward className="text-amber-600" />
                        <span className="text-sm font-bold text-amber-700">Achievements</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Professional <span className="gradient-text">Certifications</span>
                    </h2>
                </motion.div>

                <div className="relative max-w-7xl mx-auto">
                    {/* Navigation Buttons */}
                    <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-20">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={prevSlide}
                            className="rounded-full w-12 h-12 bg-white/80 backdrop-blur shadow-lg hover:bg-primary hover:text-white border-primary/20 transition-all text-xl"
                        >
                            <FaChevronLeft />
                        </Button>
                    </div>
                    <div className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 z-20">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={nextSlide}
                            className="rounded-full w-12 h-12 bg-white/80 backdrop-blur shadow-lg hover:bg-primary hover:text-white border-primary/20 transition-all text-xl"
                        >
                            <FaChevronRight />
                        </Button>
                    </div>

                    {/* Carousel Viewport */}
                    <div className="overflow-hidden px-2 py-4">
                        <motion.div
                            className="flex gap-6 justify-center"
                            initial={false}
                            animate={{ x: direction * -5 }} // Subtle shake effect on change
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                                {getVisibleCertificates().map((cert, index) => (
                                    <motion.div
                                        key={`${cert.name}-${index}`}
                                        layout
                                        initial={{ opacity: 0, scale: 0.8, x: direction * 50 }}
                                        animate={{ opacity: 1, scale: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.8, x: direction * -50 }}
                                        transition={{ duration: 0.4 }}
                                        className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0"
                                    >
                                        <Card className="h-full glass-card hover:shadow-2xl transition-all duration-300 group overflow-hidden border-2 border-white/50 relative">
                                            {/* Decorative Gradient Top */}
                                            <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${cert.color}`} />

                                            <CardContent className="p-6 flex flex-col items-center text-center h-full">
                                                {/* Image Placeholder */}
                                                <div className="w-full h-48 mb-6 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all relative border border-gray-100 bg-white">
                                                    <Image
                                                        src={cert.image}
                                                        alt={cert.name}
                                                        fill
                                                        className="object-contain p-2 hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>

                                                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2 min-h-[3.5rem]">{cert.name}</h3>
                                                <div className="text-muted-foreground font-medium mb-1">{cert.issuer}</div>

                                                <Badge variant="secondary" className="mb-6 bg-secondary/50">
                                                    Issued: {cert.date}
                                                </Badge>

                                                <Button asChild size="sm" variant="outline" className="mt-auto w-full rounded-full border-primary/20 hover:bg-primary hover:text-white group/btn">
                                                    <Link href={cert.link}>
                                                        View Credential <FaExternalLinkAlt className="ml-2 text-xs opacity-70 group-hover/btn:opacity-100" />
                                                    </Link>
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 shadow-lg shadow-amber-500/25">
                        <Link href="/certificates">
                            <FaAward className="mr-2" />
                            View All Certifications
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
