import type { PageConfig, ResumeData, SectionConfig } from '../../../types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

/* Section Components - In a real app, these might be shared/generic, but styled specifically for this template here */

const Header = ({ data }: { data: ResumeData }) => (
    <header className="border-b border-slate-200 pb-10 mb-8">
        <div className="flex justify-between items-start gap-12">
            <div className="flex-1">
                <h1 className="text-5xl font-extrabold tracking-tight mb-3 font-montserrat text-slate-900 leading-none">
                    {data.personalInfo.fullName.toUpperCase()}
                </h1>
                <p className="text-sm font-bold tracking-[0.2em] text-cyan-700 uppercase font-inter mt-4">
                    {data.role || data.experience[0]?.position || 'Professional'}
                </p>
            </div>
            {data.personalInfo.profileImage && (
                <div className="w-28 h-28 rounded-2xl overflow-hidden shadow-lg ring-4 ring-slate-50 shrink-0">
                    <img src={data.personalInfo.profileImage} alt="Profile" className="w-full h-full object-cover" />
                </div>
            )}
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8 text-[11px] font-semibold text-slate-500 font-inter">
            {data.personalInfo.email && <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-cyan-600" /> {data.personalInfo.email}</span>}
            {data.personalInfo.phone && <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-cyan-600" /> {data.personalInfo.phone}</span>}
            {data.personalInfo.location && <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-cyan-600" /> {data.personalInfo.location}</span>}
            {data.personalInfo.website && <span className="flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-cyan-600" /> {data.personalInfo.website}</span>}
        </div>
    </header>
);

const ContinuationHeader = ({ data }: { data: ResumeData }) => (
    <header className="border-b border-slate-200 pb-6 mb-8 flex justify-between items-center opacity-50">
        <h2 className="text-xl font-bold text-slate-900 uppercase tracking-widest">{data.personalInfo.fullName}</h2>
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Continuation Page</span>
    </header>
)

const SectionTitle = ({ title }: { title: string }) => (
    <div className="flex items-center gap-3 mb-5 border-b border-slate-200 pb-2 break-after-avoid">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 font-montserrat">{title}</h2>
    </div>
);

const SummarySection = ({ data }: { data: ResumeData }) => (data.personalInfo.summary ? (
    <section className="mb-8">
        <SectionTitle title="Professional Narrative" />
        <p className="text-[10pt] leading-relaxed text-slate-600 font-medium font-inter text-justify">{data.personalInfo.summary}</p>
    </section>
) : null);

const ExperienceSection = ({ data, config }: { data: ResumeData, config: SectionConfig }) => {
    // Determine which items to show based on config.itemIds OR show all (mocking logic)
    // For now, if itemIds is missing, show ALL.
    const items = config.itemIds
        ? data.experience.filter(e => config.itemIds?.includes(e.id))
        : data.experience;

    if (items.length === 0) return null;

    return (
        <section className="mb-8">
            <SectionTitle title="Experience" />
            <div className="space-y-6">
                {items.map((exp) => (
                    <div key={exp.id} className="relative pl-6 border-l-2 border-slate-100 break-inside-avoid">
                        <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="text-sm font-bold text-slate-900">{exp.position}</h3>
                            <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full whitespace-nowrap">
                                {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                            </span>
                        </div>
                        <p className="text-[10px] font-bold text-cyan-700 uppercase tracking-widest mb-2">{exp.company}</p>
                        <ul className="space-y-1.5">
                            {exp.description.map((bullet, i) => (
                                <li key={i} className="text-[10pt] leading-snug text-slate-600 flex gap-2">
                                    <span className="text-cyan-400 mt-1.5 text-[6px]">●</span>
                                    <span>{bullet}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

const SkillsSection = ({ data }: { data: ResumeData }) => (
    <section className="mb-8 break-inside-avoid">
        <SectionTitle title="Expertise & Skills" />
        <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
                <span key={skill} className="text-[9pt] font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
                    {skill}
                </span>
            ))}
        </div>
    </section>
);

const EducationSection = ({ data }: { data: ResumeData }) => (
    <section className="mb-8 break-inside-avoid">
        <SectionTitle title="Education" />
        <div className="space-y-4">
            {data.education.map((edu) => (
                <div key={edu.id}>
                    <h3 className="text-[11pt] font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-[10pt] text-slate-600 font-medium">{edu.school}</p>
                    <p className="text-[9pt] text-slate-400 mt-0.5">{edu.startDate} — {edu.endDate}</p>
                </div>
            ))}
        </div>
    </section>
);

const ProjectsSection = ({ data }: { data: ResumeData }) => (
    <section className="mb-8">
        <SectionTitle title="Key Projects" />
        <div className="space-y-6">
            {data.projects.map((proj) => (
                <div key={proj.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline mb-1">
                        <h3 className="text-[11pt] font-bold text-slate-900">{proj.name}</h3>
                        {proj.link && <span className="text-[9pt] text-cyan-600 underline">{proj.link}</span>}
                    </div>
                    <div className="flex gap-2 mb-2">
                        {proj.technologies.slice(0, 4).map(t => <span key={t} className="text-[8px] uppercase tracking-wider font-bold text-slate-400 border border-slate-200 px-1 rounded">{t}</span>)}
                    </div>
                    <ul className="space-y-1">
                        {proj.description.map((d, i) => (
                            <li key={i} className="text-[10pt] leading-snug text-slate-600 flex gap-2">
                                <span className="text-slate-300 mt-1.5 text-[6px]">●</span>
                                <span>{d}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </section>
);

// Dispatcher for Sections
const SectionDispatcher = ({ section, data }: { section: SectionConfig, data: ResumeData }) => {
    switch (section.type) {
        case 'personal-info': return null; // Handled in header usually, or specific section
        case 'summary': return <SummarySection data={data} />;
        case 'experience': return <ExperienceSection data={data} config={section} />;
        case 'projects': return <ProjectsSection data={data} />;
        case 'skills': return <SkillsSection data={data} />;
        case 'education': return <EducationSection data={data} />;
        // Add others...
        default: return (
            <div className="p-4 border border-dashed border-red-300 text-red-400 text-xs mb-4 rounded bg-red-50">
                Unknown Section: {section.type}
            </div>
        );
    }
};

const ProfessionalTemplate = ({ page, data }: { page: PageConfig, data: ResumeData }) => {
    return (
        <div className="p-[20mm] h-full flex flex-col font-sans">
            {page.pageType === 'PRIMARY' ? <Header data={data} /> : <ContinuationHeader data={data} />}

            <div className="flex-1">
                {page.sections.map(section => (
                    <SectionDispatcher key={section.id} section={section} data={data} />
                ))}
            </div>
        </div>
    );
};

export default ProfessionalTemplate;
