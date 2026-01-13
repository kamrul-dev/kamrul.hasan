export interface Project {
    slug: string;
    title: string;
    description: string;
    longDescription: string;
    image: string;
    gallery: string[];
    technologies: string[];
    category: string[];
    links: { demo: string; repo: string };
    color: string;
    featured?: boolean;
    challenges: string[];
    solutions: string[];
    outcomes: string[];
    duration: string;
    role: string;
    client: string;
}

export const projects: Project[] = [
    {
        slug: "cloud-infrastructure-automation",
        title: "Cloud Infrastructure Automation",
        description: "Automated provisioning of AWS infrastructure using Terraform and Ansible with full state management.",
        longDescription: "This comprehensive project involved designing and implementing a fully automated cloud infrastructure solution that reduced deployment time by 80% and eliminated manual configuration errors. The system manages multi-region AWS infrastructure with automatic scaling, disaster recovery, and compliance monitoring built-in.",
        image: "/assests/images/project1.png",
        gallery: ["/assests/images/project1.png", "/assests/images/project2.png", "/assests/images/project3.png"],
        technologies: ["AWS", "Terraform", "Ansible", "CloudFormation", "Python", "Bash", "GitHub Actions"],
        category: ["cloud", "automation"],
        links: { demo: "#", repo: "https://github.com" },
        color: "from-blue-500 to-cyan-400",
        featured: true,
        challenges: [
            "Complex multi-account AWS architecture with cross-region requirements",
            "State management across distributed team workflows",
            "Integration with legacy systems while maintaining security compliance",
            "Zero-downtime migration from manual to automated deployments"
        ],
        solutions: [
            "Implemented AWS Organizations with Service Control Policies for governance",
            "Set up S3 backend with DynamoDB locking for Terraform state",
            "Created custom Ansible playbooks with idempotent configuration management",
            "Designed blue-green deployment strategy for seamless transitions"
        ],
        outcomes: [
            "80% reduction in deployment time",
            "99.99% infrastructure uptime achieved",
            "Zero configuration drift detected post-implementation",
            "50% reduction in cloud infrastructure costs"
        ],
        duration: "4 months",
        role: "Lead DevOps Engineer",
        client: "Enterprise Tech Corp"
    },
    {
        slug: "microservices-cicd-pipeline",
        title: "Microservices CI/CD Pipeline",
        description: "Zero-downtime deployment pipeline for microservices using Jenkins, Docker, and Kubernetes.",
        longDescription: "Architected and implemented a comprehensive CI/CD pipeline that enables rapid, reliable deployments of 30+ microservices to production multiple times per day. The pipeline includes automated testing, security scanning, and intelligent rollback mechanisms.",
        image: "/assests/images/project2.png",
        gallery: ["/assests/images/project2.png", "/assests/images/project1.png", "/assests/images/project3.png"],
        technologies: ["Jenkins", "Docker", "Kubernetes", "Helm", "ArgoCD", "SonarQube", "Nexus"],
        category: ["cicd", "automation"],
        links: { demo: "#", repo: "https://github.com" },
        color: "from-violet-500 to-purple-500",
        featured: false,
        challenges: [
            "Managing dependencies between 30+ interconnected microservices",
            "Ensuring consistent builds across development, staging, and production",
            "Implementing automated rollback for failed deployments",
            "Reducing pipeline execution time while maintaining quality gates"
        ],
        solutions: [
            "Designed service mesh with intelligent traffic routing using Istio",
            "Implemented GitOps workflow with ArgoCD for declarative deployments",
            "Created comprehensive test suites with parallel execution",
            "Built custom Jenkins shared libraries for standardized pipelines"
        ],
        outcomes: [
            "Deployment frequency increased from weekly to 50+ per day",
            "Mean time to recovery reduced from hours to minutes",
            "Zero failed deployments reaching production in 6 months",
            "Developer productivity increased by 40%"
        ],
        duration: "6 months",
        role: "Senior DevOps Engineer",
        client: "FinTech Solutions Inc"
    },
    {
        slug: "centralized-monitoring-system",
        title: "Centralized Monitoring System",
        description: "Comprehensive monitoring solution using Prometheus and Grafana with custom alerting rules.",
        longDescription: "Built an enterprise-grade observability platform that provides real-time insights into application performance, infrastructure health, and business metrics. The system processes millions of metrics per minute and provides predictive alerting to prevent incidents before they impact users.",
        image: "/assests/images/project3.png",
        gallery: ["/assests/images/project3.png", "/assests/images/project1.png", "/assests/images/project2.png"],
        technologies: ["Prometheus", "Grafana", "ELK Stack", "Jaeger", "PagerDuty", "Slack", "Python"],
        category: ["monitoring", "cloud"],
        links: { demo: "#", repo: "https://github.com" },
        color: "from-emerald-500 to-teal-500",
        featured: false,
        challenges: [
            "Processing and storing billions of metrics efficiently",
            "Correlating logs, metrics, and traces across distributed systems",
            "Reducing alert fatigue while maintaining incident coverage",
            "Creating actionable dashboards for different stakeholder groups"
        ],
        solutions: [
            "Implemented Thanos for long-term metric storage and global querying",
            "Built unified observability platform with OpenTelemetry integration",
            "Designed intelligent alerting with ML-based anomaly detection",
            "Created role-based dashboards with drill-down capabilities"
        ],
        outcomes: [
            "Mean time to detect issues reduced by 70%",
            "Alert noise reduced by 85% through intelligent grouping",
            "Infrastructure visibility increased from 60% to 98%",
            "Saved $2M annually in incident-related costs"
        ],
        duration: "5 months",
        role: "Platform Engineer",
        client: "Global Retail Corp"
    },
    {
        slug: "serverless-deployments",
        title: "Serverless Deployments",
        description: "Event-driven serverless architecture using AWS Lambda, API Gateway, and DynamoDB.",
        longDescription: "Designed and implemented a fully serverless backend architecture that automatically scales to handle millions of requests while maintaining sub-100ms response times. The solution eliminated server management overhead and reduced operational costs by 60%.",
        image: "/assests/images/project1.png",
        gallery: ["/assests/images/project1.png", "/assests/images/project2.png", "/assests/images/project3.png"],
        technologies: ["AWS Lambda", "API Gateway", "DynamoDB", "SQS", "EventBridge", "Serverless Framework", "Node.js"],
        category: ["cloud", "automation"],
        links: { demo: "#", repo: "https://github.com" },
        color: "from-orange-500 to-amber-500",
        featured: false,
        challenges: [
            "Managing cold start latency for customer-facing APIs",
            "Implementing distributed transactions across serverless functions",
            "Debugging and tracing requests through complex event-driven flows",
            "Optimizing costs while maintaining performance SLAs"
        ],
        solutions: [
            "Implemented provisioned concurrency for critical endpoints",
            "Designed saga pattern for distributed transaction management",
            "Integrated AWS X-Ray for end-to-end request tracing",
            "Built cost optimization automation with usage analysis"
        ],
        outcomes: [
            "60% reduction in infrastructure costs",
            "99.95% API availability achieved",
            "Average response time under 50ms",
            "Zero server maintenance overhead"
        ],
        duration: "3 months",
        role: "Cloud Architect",
        client: "E-commerce Startup"
    },
    {
        slug: "gitops-workflow",
        title: "GitOps Workflow",
        description: "Implemented GitOps for Kubernetes using ArgoCD for automated application synchronization.",
        longDescription: "Transformed the deployment workflow by implementing a pure GitOps approach where Git becomes the single source of truth for infrastructure and application state. This eliminated manual kubectl operations and provided complete audit trails for all changes.",
        image: "/assests/images/project2.png",
        gallery: ["/assests/images/project2.png", "/assests/images/project1.png", "/assests/images/project3.png"],
        technologies: ["ArgoCD", "GitOps", "Helm", "Kustomize", "Kubernetes", "GitHub", "Sealed Secrets"],
        category: ["cicd", "automation"],
        links: { demo: "#", repo: "https://github.com" },
        color: "from-pink-500 to-rose-500",
        featured: false,
        challenges: [
            "Managing secrets securely in Git repositories",
            "Handling environment-specific configurations at scale",
            "Ensuring consistency between desired and actual cluster state",
            "Training development teams on GitOps principles"
        ],
        solutions: [
            "Implemented Sealed Secrets for secure secret management",
            "Designed Kustomize overlays for environment differentiation",
            "Set up automated drift detection and reconciliation",
            "Created comprehensive documentation and training programs"
        ],
        outcomes: [
            "100% deployment traceability through Git history",
            "Deployment errors reduced by 90%",
            "Recovery time reduced from hours to minutes",
            "Developer onboarding time reduced by 50%"
        ],
        duration: "2 months",
        role: "DevOps Engineer",
        client: "SaaS Platform Inc"
    },
    {
        slug: "security-compliance-scanner",
        title: "Security Compliance Scanner",
        description: "Automated security scanning in CI pipelines using SonarQube and Trivy.",
        longDescription: "Built an integrated security-as-code solution that automatically scans code, dependencies, container images, and infrastructure configurations for vulnerabilities. The system provides developers with immediate feedback and blocks non-compliant changes from reaching production.",
        image: "/assests/images/project1.png",
        gallery: ["/assests/images/project1.png", "/assests/images/project2.png", "/assests/images/project3.png"],
        technologies: ["SonarQube", "Trivy", "OWASP ZAP", "Snyk", "Checkov", "GitHub Actions", "Python"],
        category: ["automation", "monitoring"],
        links: { demo: "#", repo: "https://github.com" },
        color: "from-red-500 to-orange-500",
        featured: false,
        challenges: [
            "Integrating multiple security tools with different outputs",
            "Balancing security requirements with developer velocity",
            "Managing false positives without compromising security",
            "Meeting compliance requirements across multiple frameworks"
        ],
        solutions: [
            "Built unified security dashboard with aggregated findings",
            "Implemented risk-based prioritization for vulnerability remediation",
            "Created allowlisting mechanism for verified false positives",
            "Mapped security controls to SOC2, PCI-DSS, and HIPAA requirements"
        ],
        outcomes: [
            "100% of code changes scanned before merge",
            "Critical vulnerabilities reduced by 95%",
            "Achieved SOC2 Type II certification",
            "Mean time to remediate reduced from weeks to days"
        ],
        duration: "4 months",
        role: "Security Engineer",
        client: "Healthcare Tech Corp"
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find(p => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
    return projects.map(p => p.slug);
}
