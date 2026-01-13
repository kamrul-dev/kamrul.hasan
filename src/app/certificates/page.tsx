import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

interface Certificate {
    title: string;
    organization: string;
    image: string;
}

const certificates: Certificate[] = [
    {
        title: "Server Administration Essential Training",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/1.server_administration.png",
    },
    {
        title: "Windows Server 2022: Install and Configure Active Directory",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/2.configure_AD.png",
    },
    {
        title: "Windows Server 2022: Installation and Configuration",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/3.server_install_and_configure.png",
    },
    {
        title: "Advanced MySQL Database Administration",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/4.advance_mysql_admin.png",
    },
    {
        title: "Learning Relational Databases",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/5.learning_rel_db.png",
    },
    {
        title: "MySQL Database Administration",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/6.mysql_db_admin.png",
    },
    {
        title: "GraphQL Essential Training",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/7.graphQL_essential.png",
    },
    {
        title: "PostgreSQL Essential Training",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/8.postgresql_essential.png",
    },
    {
        title: "Learning TypeScript",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/9.learning_typescript.png",
    },
    {
        title: "Learning the JavaScript Language",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/10.learning_js.png",
    },
    {
        title: "Node.js Essential Training",
        organization: "LinkedIn Learning",
        image: "/assests/images/certificates/11.node_js_essential.png",
    },
    {
        title: "100w Cybersecurity Practices for Industrial Control Systems",
        organization: "CISA - Homeland Security, USA",
        image: "/assests/images/certificates/12.cyber_security_ics.png",
    },
    {
        title: "Introduction to Cybersecurity",
        organization: "CISCO",
        image: "/assests/images/certificates/13.intro_cyber_sec.png",
    },
    {
        title: 'Masterclass on "Your should learn Cybersecurity"',
        organization: "Grameenphone Academy",
        image: "/assests/images/certificates/14.masterclass_on_cyber.png",
    },
    {
        title: "Masterclass on Ethical Hacking",
        organization: "Grameenphone Academy",
        image: "/assests/images/certificates/15.master_CEH.png",
    },
    {
        title: "OPSWAT Introduction to Critical Infrastructure Protection (ICIP)",
        organization: "OPSWAT",
        image: "/assests/images/certificates/16.critical_icip.png",
    },
    {
        title: "Certified Ethical Hacking",
        organization: "Arena Web Security",
        image: "/assests/images/certificates/17.ceh_aws.jpg",
    },
];

export default function CertificatesPage() {
    return (
        <main className="min-h-screen pt-24 pb-16">
            <div className="container mx-auto px-4">
                <div className="mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center text-primary hover:underline font-semibold"
                    >
                        ← Back to Portfolio
                    </Link>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                    All <span className="text-accent">Certificates</span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certificates.map((cert, index) => (
                        <Card
                            key={index}
                            className="overflow-hidden hover:shadow-xl hover:border-primary transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={cert.image}
                                    alt={cert.title}
                                    fill
                                    className="object-cover border-b-2 border-primary"
                                />
                            </div>
                            <CardContent className="p-4">
                                <h3 className="text-lg font-bold text-primary mb-2">{cert.title}</h3>
                                <p className="text-accent text-sm">{cert.organization}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </main>
    );
}
