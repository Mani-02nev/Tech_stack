import { type ResumeData, type ATSResult, type JDMatchResult } from "../types";

// API KEY REMOVED per user request to use local response store
// import { GoogleGenAI } from "@google/genai";
// const API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || "";
// const ai = ...

// Local Response Store (10 Variations per category)
const AI_RESPONSE_STORE = {
    summaries: [
        "Results-driven professional with a proven track record of delivering high-impact solutions in dynamic environments. Expert in leveraging extensive industry knowledge to drive operational excellence and strategic growth.",
        "Dedicated and innovative specialist committed to achieving exceptional results through creative problem-solving and rigorous attention to detail. passionate about continuous learning and contributing to team success.",
        "Strategic thinker with a strong background in project management and cross-functional leadership. Adept at translating complex requirements into actionable plans that exceed business objectives.",
        "Highly motivated individual with a unique blend of technical expertise and interpersonal skills. Eager to leverage diverse experience to drive innovation and value in a challenging role.",
        "Accomplished expert with a history of success in optimizing processes and enhancing productivity. Proven ability to lead teams, manage stakeholders, and deliver projects on time and within budget.",
        "Dynamic professional known for adaptability and a strong work ethic. Skilled in identifying opportunities for improvement and implementing effective strategies to achieve organizational goals.",
        "Visionary leader with a passion for driving change and fostering a culture of excellence. Experienced in navigating complex challenges and delivering sustainable results in competitive markets.",
        "Detail-oriented analyst with a deep understanding of data-driven decision making. Proficient in transforming raw data into strategic insights that drive business performance and growth.",
        "Creative problem solver with a hands-on approach to tackling technical challenges. Committed to delivering high-quality solutions that enhance user experience and operational efficiency.",
        "Ambitious self-starter with a strong foundation in industry best practices. Ready to apply academic knowledge and practical skills to make a meaningful impact in a forward-thinking organization."
    ],
    bulletPoints: [
        "Spearheaded the design and implementation of a scalable solution, resulting in a 40% increase in operational efficiency.",
        "Orchestrated cross-functional teams to deliver critical projects ahead of schedule, reducing time-to-market by 25%.",
        "Optimized resource allocation strategies, leading to a 15% cost reduction while maintaining high quality standards.",
        "Developed and deployed automated workflows that eliminated manual errors and saved 20+ hours of work per week.",
        "Revitalized client relationships by delivering tailored solutions, improving customer satisfaction scores by 30%.",
        "Engineered a robust data pipeline that handled 1M+ daily transactions with 99.9% uptime reliability.",
        "Championed a continuous improvement initiative that streamlined processes and increased team productivity by 20%.",
        "Collaborated with senior stakeholders to define strategic roadmaps, ensuring alignment with long-term business goals.",
        "Implemented rigorous testing protocols that reduced post-deployment defects by 50% across all release cycles.",
        "Mentored junior team members, fostering a culture of knowledge sharing and technical excellence within the department."
    ],
    skills: [
        ["React", "TypeScript", "Node.js", "System Design", "AWS", "Docker", "Kubernetes", "GraphQL", "CI/CD", "Testing"],
        ["Python", "Django", "PostgreSQL", "Machine Learning", "Data Analysis", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "FastAPI"],
        ["Java", "Spring Boot", "Microservices", "Hibernate", "MySQL", "Redis", "Kafka", "Maven", "Jenkins", "Cloud Foundry"],
        ["JavaScript", "HTML5", "CSS3", "Vue.js", "Tailwind CSS", "Figma", "UI/UX Design", "Responsive Design", "Accessibility", "Git"],
        ["C#", ".NET Core", "Azure", "SQL Server", "Entity Framework", "MVC", "REST APIs", "DevOps", "PowerShell", "Agile"],
        ["Go", "gRPC", "Protobuf", "Terraform", "Prometheus", "Grafana", "Linux", "Bash Scripting", "Distributed Systems", "Concurrency"],
        ["Swift", "iOS Development", "SwiftUI", "UIKit", "Core Data", "XCode", "Unit Testing", "Mobile Architecture", "Human Interface Guidelines", "CocoaPods"],
        ["Kotlin", "Android Development", "Jetpack Compose", "Coroutines", "Room", "Retrofit", "Material Design", "Gradle", "Firebase", "MVVM"],
        ["PHP", "Laravel", "Symfony", "MySQL", "Nginx", "Apache", "Composer", "jQuery", "Bootstrap", "WordPress"],
        ["Ruby", "Ruby on Rails", "RSpec", "Sidekiq", "PostgreSQL", "Heroku", "Redis", "JavaScript", "HTML", "CSS"]
    ],
    projectDescriptions: [
        ["Designed and built a comprehensive dashboard.", "Improved user engagement by 25% through intuitive UI.", "Integrated third-party APIs for real-time data syncing."],
        ["Led the development of a high-traffic e-commerce platform.", "Optimized checkout flow, increasing conversion rates by 15%.", "Implemented secure payment gateway integrations."],
        ["Architected a microservices-based backend system.", "Ensured 99.9% system uptime through redundant design.", "Reduced API latency by 40% with efficient caching."],
        ["Created an automated reporting tool for internal analytics.", "Saved 10 hours of manual work weekly for the data team.", "Visualized complex datasets using interactive charts."],
        ["Developed a mobile-first social networking application.", "Grew user base to 10k+ within the first three months.", "Implemented real-time chat and notification features."],
        ["Built a scalable content management system (CMS).", "Streamlined content publishing workflows for editors.", "Enhanced SEO performance leading to higher organic traffic."],
        ["Engineered a machine learning model for predictive maintenance.", "Reduced equipment downtime by 20% through early alerts.", "Processed large-scale sensor data in real-time."],
        ["Revamped a legacy customer support portal.", "Improved ticket resolution time by 30% with better UX.", "Integrated AI-powered chatbot for instant query support."],
        ["Designed a secure authentication system with OAuth 2.0.", "Enhanced platform security and user data privacy.", "Implemented multi-factor authentication (MFA)."],
        ["Launched a cross-platform fitness tracking app.", "Achieved 4.8-star rating on App Store and Play Store.", "Synced data seamlessly across mobile and wearable devices."]
    ]
};

/**
 * Local AI Service
 * Returns pre-defined "best practice" responses from a local store 
 * to ensure instant, reliable, and free functionality without API calls.
 */
export const aiService = {
    /** Helper to get a random item from the store */
    getRandom<T>(pool: T[]): T {
        return pool[Math.floor(Math.random() * pool.length)];
    },

    async generateSummary(_data: Partial<ResumeData>): Promise<string> {
        // Simulate "processing" time
        await new Promise(resolve => setTimeout(resolve, 600));
        return this.getRandom(AI_RESPONSE_STORE.summaries);
    },

    async rewriteProfessional(_text: string, _title: string, _role?: string): Promise<string> {
        await new Promise(resolve => setTimeout(resolve, 600));
        return this.getRandom(AI_RESPONSE_STORE.summaries);
    },

    async optimizeBulletPoint(_bullet: string): Promise<string> {
        await new Promise(resolve => setTimeout(resolve, 500));
        return this.getRandom(AI_RESPONSE_STORE.bulletPoints);
    },

    async analyzeATS(_data: ResumeData): Promise<ATSResult> {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return {
            score: Math.floor(Math.random() * (95 - 70) + 70), // Random score between 70 and 95
            feedback: "This resume has a strong foundation but could benefit from more specific metrics.",
            improvementAreas: [
                "Quantify your achievements with numbers (e.g., 'Increased revenue by 20%').",
                "Ensure your skills section matches keywords from your target job descriptions.",
                "Use more active verbs at the start of your bullet points."
            ],
            missingKeywords: ["Strategic Planning", "Cross-functional Leadership", "Agile Methodologies"]
        };
    },

    async matchJobDescription(data: ResumeData, _jd: string): Promise<JDMatchResult> {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return {
            score: Math.floor(Math.random() * (90 - 60) + 60),
            matchingSkills: data.skills.slice(0, 5),
            missingSkills: ["Niche Domain Knowledge", "Specific Enterprise Tool"],
            recommendations: "Your profile is a good match. Focus on highlighting your experience with the missing skills in your summary or project descriptions."
        };
    },

    async getRecruiterFeedback(_data: ResumeData): Promise<{ redFlags: string[], probability: number, tips: string[] }> {
        await new Promise(resolve => setTimeout(resolve, 800));
        return {
            redFlags: [],
            probability: Math.floor(Math.random() * (90 - 70) + 70),
            tips: [
                "Ensure your LinkedIn profile is up to date and linked.",
                "Tailor your summary to the specific role you are applying for.",
                "Double-check for any typos or formatting inconsistencies."
            ]
        };
    },

    async suggestSkills(_title: string): Promise<string[]> {
        await new Promise(resolve => setTimeout(resolve, 400));
        return this.getRandom(AI_RESPONSE_STORE.skills);
    },

    async generateProjectDescription(_name: string, _technologies: string[]): Promise<string[]> {
        await new Promise(resolve => setTimeout(resolve, 600));
        return this.getRandom(AI_RESPONSE_STORE.projectDescriptions);
    }
};
