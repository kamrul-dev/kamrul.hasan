"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FaPaperPlane, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

const contactInfo = [
    {
        icon: <FaEnvelope />,
        title: "Email",
        value: "kamrul.hasan.swe@gmail.com",
        link: "mailto:kamrul.hasan.swe@gmail.com",
        color: "from-blue-500 to-cyan-500",
        bg: "bg-blue-500/10"
    },
    {
        icon: <FaPhoneAlt />,
        title: "Phone",
        value: "+880 1234 567890",
        link: "tel:+8801234567890",
        color: "from-emerald-500 to-teal-500",
        bg: "bg-emerald-500/10"
    },
    {
        icon: <FaMapMarkerAlt />,
        title: "Location",
        value: "Dhaka, Bangladesh",
        link: "#",
        color: "from-pink-500 to-rose-500",
        bg: "bg-pink-500/10"
    }
];


export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate sending
        await new Promise(resolve => setTimeout(resolve, 2000));
        alert("Thank you for your message! I will get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setIsSubmitting(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            {/* Stunning Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-fuchsia-50/50 to-amber-50" />

            {/* Floating Orbs */}
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-violet-400/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-400/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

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
                        <span className="text-sm font-semibold text-violet-600">Let's Connect</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Have a project in mind or want to discuss DevOps solutions? I'd love to hear from you.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
                    {/* Left Column: Contact Info which corresponds to right side visual balance usually */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="prose prose-lg dark:prose-invert">
                            <h3 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent mb-4">
                                Let's build something amazing together!
                            </h3>
                            <p className="text-muted-foreground mb-8">
                                I'm currently available for freelance work or full-time opportunities.
                                If you have a project that needs some creative touch, let's chat.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {contactInfo.map((item, index) => (
                                <motion.a
                                    key={item.title}
                                    href={item.link}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    className="flex items-center gap-5 p-4 rounded-2xl glass-card hover:bg-white/50 transition-all group"
                                >
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground font-medium mb-1">{item.title}</div>
                                        <div className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{item.value}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Decorative background blob for form */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-violet-600 to-pink-600 rounded-[2rem] opacity-20 blur-2xl -z-10" />

                        <Card className="glass-card border-white/50 shadow-2xl overflow-hidden rounded-[2rem]">
                            <CardContent className="p-8 md:p-10">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-sm font-medium ml-1">Name</label>
                                            <div className="relative group">
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="Your Name"
                                                    className="h-12 bg-white/50 border-input/50 focus:bg-white transition-all rounded-xl pl-4 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                                                />
                                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity -z-10 blur-sm" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-medium ml-1">Email</label>
                                            <div className="relative group">
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    placeholder="your@email.com"
                                                    className="h-12 bg-white/50 border-input/50 focus:bg-white transition-all rounded-xl pl-4 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="subject" className="text-sm font-medium ml-1">Subject</label>
                                        <Input
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            placeholder="What is this regarding?"
                                            className="h-12 bg-white/50 border-input/50 focus:bg-white transition-all rounded-xl pl-4 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            placeholder="Write your message here..."
                                            className="bg-white/50 border-input/50 focus:bg-white transition-all rounded-xl p-4 resize-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full h-14 text-lg bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 transition-all rounded-xl shadow-lg shadow-violet-500/25 group"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            "Sending..."
                                        ) : (
                                            <>
                                                Send Message
                                                <FaPaperPlane className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
