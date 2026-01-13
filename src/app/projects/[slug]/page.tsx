import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug, getAllProjectSlugs, projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    FaArrowLeft,
    FaExternalLinkAlt,
    FaGithub,
    FaClock,
    FaUser,
    FaBuilding,
    FaCheckCircle,
    FaLightbulb,
    FaTrophy,
    FaChevronLeft,
    FaChevronRight
} from "react-icons/fa";

// Generate static params for all projects
export async function generateStaticParams() {
    return getAllProjectSlugs().map((slug) => ({
        slug: slug,
    }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: `${project.title} | DevOps Portfolio`,
        description: project.description,
    };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    // Get previous and next projects for navigation
    const currentIndex = projects.findIndex(p => p.slug === slug);
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

    return (
        <main className="min-h-screen pt-24 pb-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10`} />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-violet-500/20 to-transparent rounded-full blur-3xl" />

                <div className="container mx-auto px-4 relative z-10">
                    {/* Back Button */}
                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
                    >
                        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                        Back to Projects
                    </Link>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Project Info */}
                        <div className="space-y-6">
                            {project.featured && (
                                <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                                    Featured Project
                                </Badge>
                            )}

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                                {project.title.split(' ').slice(0, -1).join(' ')}{' '}
                                <span className="gradient-text">{project.title.split(' ').slice(-1)}</span>
                            </h1>

                            <p className="text-xl text-muted-foreground leading-relaxed">
                                {project.longDescription}
                            </p>

                            {/* Project Meta */}
                            <div className="grid grid-cols-3 gap-4 py-6">
                                <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                                    <FaClock className="text-2xl mx-auto mb-2 text-violet-600" />
                                    <div className="text-sm text-muted-foreground">Duration</div>
                                    <div className="font-bold">{project.duration}</div>
                                </div>
                                <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                                    <FaUser className="text-2xl mx-auto mb-2 text-pink-600" />
                                    <div className="text-sm text-muted-foreground">Role</div>
                                    <div className="font-bold text-sm">{project.role}</div>
                                </div>
                                <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl">
                                    <FaBuilding className="text-2xl mx-auto mb-2 text-amber-600" />
                                    <div className="text-sm text-muted-foreground">Client</div>
                                    <div className="font-bold text-sm">{project.client}</div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4">
                                <Button asChild size="lg" className="rounded-full">
                                    <Link href={project.links.demo}>
                                        <FaExternalLinkAlt className="mr-2" />
                                        Live Demo
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="rounded-full">
                                    <Link href={project.links.repo}>
                                        <FaGithub className="mr-2" />
                                        View Code
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {/* Hero Image */}
                        <div className="relative">
                            <div className={`absolute inset-0 bg-gradient-to-r ${project.color} rounded-3xl blur-2xl opacity-30 scale-95`} />
                            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width={800}
                                    height={500}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technologies Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-6 text-center">Technologies Used</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {project.technologies.map((tech, index) => (
                            <Badge
                                key={tech}
                                variant="secondary"
                                className="px-4 py-2 text-sm font-medium"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {tech}
                            </Badge>
                        ))}
                    </div>
                </div>
            </section>

            {/* Challenges, Solutions, Outcomes */}
            <section className="py-16 bg-gradient-to-b from-transparent via-violet-50/30 to-transparent">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Challenges */}
                        <Card className="overflow-hidden">
                            <div className="h-2 bg-gradient-to-r from-red-500 to-orange-500" />
                            <CardContent className="p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl">
                                        <FaLightbulb className="text-white text-xl" />
                                    </div>
                                    <h3 className="text-xl font-bold">Challenges</h3>
                                </div>
                                <ul className="space-y-3">
                                    {project.challenges.map((challenge, index) => (
                                        <li key={index} className="flex gap-3 text-muted-foreground">
                                            <span className="w-6 h-6 flex-shrink-0 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold">
                                                {index + 1}
                                            </span>
                                            <span className="text-sm">{challenge}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Solutions */}
                        <Card className="overflow-hidden">
                            <div className="h-2 bg-gradient-to-r from-violet-500 to-purple-500" />
                            <CardContent className="p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl">
                                        <FaCheckCircle className="text-white text-xl" />
                                    </div>
                                    <h3 className="text-xl font-bold">Solutions</h3>
                                </div>
                                <ul className="space-y-3">
                                    {project.solutions.map((solution, index) => (
                                        <li key={index} className="flex gap-3 text-muted-foreground">
                                            <span className="w-6 h-6 flex-shrink-0 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-xs font-bold">
                                                {index + 1}
                                            </span>
                                            <span className="text-sm">{solution}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Outcomes */}
                        <Card className="overflow-hidden">
                            <div className="h-2 bg-gradient-to-r from-emerald-500 to-teal-500" />
                            <CardContent className="p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl">
                                        <FaTrophy className="text-white text-xl" />
                                    </div>
                                    <h3 className="text-xl font-bold">Outcomes</h3>
                                </div>
                                <ul className="space-y-3">
                                    {project.outcomes.map((outcome, index) => (
                                        <li key={index} className="flex gap-3 text-muted-foreground">
                                            <span className="w-6 h-6 flex-shrink-0 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                                                ✓
                                            </span>
                                            <span className="text-sm">{outcome}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-8 text-center">Project Gallery</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {project.gallery.map((image, index) => (
                            <div
                                key={index}
                                className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group"
                            >
                                <Image
                                    src={image}
                                    alt={`${project.title} screenshot ${index + 1}`}
                                    width={400}
                                    height={250}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Navigation Between Projects */}
            <section className="py-16 border-t">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center">
                        {prevProject ? (
                            <Link
                                href={`/projects/${prevProject.slug}`}
                                className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
                            >
                                <FaChevronLeft className="text-muted-foreground group-hover:text-primary transition-colors" />
                                <div className="text-left">
                                    <div className="text-sm text-muted-foreground">Previous</div>
                                    <div className="font-semibold group-hover:text-primary transition-colors">
                                        {prevProject.title}
                                    </div>
                                </div>
                            </Link>
                        ) : <div />}

                        <Link
                            href="/#projects"
                            className="px-6 py-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors font-medium"
                        >
                            All Projects
                        </Link>

                        {nextProject ? (
                            <Link
                                href={`/projects/${nextProject.slug}`}
                                className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
                            >
                                <div className="text-right">
                                    <div className="text-sm text-muted-foreground">Next</div>
                                    <div className="font-semibold group-hover:text-primary transition-colors">
                                        {nextProject.title}
                                    </div>
                                </div>
                                <FaChevronRight className="text-muted-foreground group-hover:text-primary transition-colors" />
                            </Link>
                        ) : <div />}
                    </div>
                </div>
            </section>
        </main>
    );
}
