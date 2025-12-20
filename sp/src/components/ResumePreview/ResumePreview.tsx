import { useResumeStore } from '../../store/resumeStore';
import { Mail, Phone, MapPin, Globe, User } from 'lucide-react';

const ResumePreview = () => {
    const { resumeData, template } = useResumeStore();
    const {
        personalInfo = {} as any,
        experience = [],
        education = [],
        skills = [],
        projects = [],
        certifications = [],
        languages = [],
        awards = [],
        interests = []
    } = resumeData || {};

    const SectionHeader = ({ title, icon: Icon, color = "text-slate-500", border = "border-slate-200" }: any) => (
        <div className={`flex items-center gap-3 mb-5 border-b ${border} pb-2`}>
            {Icon && <Icon className={`w-4 h-4 ${color}`} />}
            <h2 className={`text-xs font-black uppercase tracking-[0.2em] ${color} font-montserrat`}>{title}</h2>
        </div>
    );

    const ProfessionalTemplate = () => (
        <div className="font-sans text-slate-800 bg-white p-[25mm] space-y-10 flex flex-col flex-1 min-h-[297mm]">
            <header className="border-b border-slate-200 pb-10 mb-8">
                <div className="flex justify-between items-start gap-12">
                    <div className="flex-1">
                        <h1 className="text-5xl font-extrabold tracking-tight mb-3 font-montserrat text-slate-900">{personalInfo.fullName}</h1>
                        <p className="text-sm font-bold tracking-[0.2em] text-primary-600 uppercase font-inter">{experience[0]?.position || 'Professional'}</p>
                    </div>
                    {personalInfo.profileImage && (
                        <img src={personalInfo.profileImage} alt="Profile" className="w-28 h-28 rounded-2xl object-cover shadow-lg shrink-0 ring-4 ring-slate-50" />
                    )}
                </div>

                <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8 text-[11px] font-semibold text-slate-500 font-inter">
                    {personalInfo.email && <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {personalInfo.phone}</span>}
                    {personalInfo.location && <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {personalInfo.location}</span>}
                    {personalInfo.website && <span className="flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> {personalInfo.website}</span>}
                </div>
            </header>

            <div className="space-y-10">
                {personalInfo.summary && (
                    <section>
                        <SectionHeader title="Professional Narrative" color="text-slate-800" border="border-slate-800" />
                        <p className="text-[14px] leading-relaxed text-slate-600 font-medium font-inter">{personalInfo.summary}</p>
                    </section>
                )}

                <section>
                    <SectionHeader title="Experience" />
                    <div className="space-y-8">
                        {experience.map((exp: any) => (
                            <div key={exp.id} className="relative pl-6 border-l-2 border-slate-100">
                                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                                    <span className="text-[11px] font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                                </div>
                                <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">{exp.company}</p>
                                <ul className="space-y-2">
                                    {exp.description.map((bullet: string, i: number) => (
                                        <li key={i} className="text-[13px] leading-relaxed text-slate-600 flex gap-3">
                                            <span className="text-slate-400 mt-1.5 text-[10px]">•</span>
                                            <span>{bullet}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-12">
                    <section>
                        <SectionHeader title="Expertise" />
                        <div className="flex flex-wrap gap-2">
                            {skills.map((skill: string) => (
                                <span key={skill} className="text-[11px] font-semibold text-slate-700 bg-slate-100/50 px-3 py-1.5 rounded-lg">{skill}</span>
                            ))}
                        </div>
                    </section>
                    <section>
                        <SectionHeader title="Education" />
                        <div className="space-y-6">
                            {education.map((edu: any) => (
                                <div key={edu.id}>
                                    <h3 className="text-[13px] font-bold text-slate-900">{edu.degree}</h3>
                                    <p className="text-[11px] text-slate-500 font-medium">{edu.school}</p>
                                    <p className="text-[10px] text-slate-400 mt-1">{edu.startDate} — {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {(certifications.length > 0 || awards.length > 0 || interests.length > 0) && (
                    <div className="grid grid-cols-3 gap-8 pt-6 border-t border-slate-50">
                        {certifications.length > 0 && (
                            <section className="col-span-1">
                                <SectionHeader title="Licences" />
                                <ul className="space-y-2">
                                    {certifications.map(c => <li key={c} className="text-[11px] text-slate-600 font-medium truncate">{c}</li>)}
                                </ul>
                            </section>
                        )}
                        {languages.length > 0 && (
                            <section className="col-span-1">
                                <SectionHeader title="Languages" />
                                <p className="text-[11px] text-slate-600 font-medium">{languages.join(', ')}</p>
                            </section>
                        )}
                        {awards.length > 0 && (
                            <section className="col-span-1">
                                <SectionHeader title="Awards" />
                                <ul className="space-y-2">
                                    {awards.map(a => <li key={a} className="text-[11px] text-slate-600 font-medium truncate">{a}</li>)}
                                </ul>
                            </section>
                        )}
                    </div>
                )}
            </div>
        </div>
    );

    const MinimalTemplate = () => (
        <div className="font-sans bg-white p-[20mm] flex flex-col flex-1">
            <header className="mb-12 flex flex-col items-center text-center">
                {personalInfo.profileImage && (
                    <img src={personalInfo.profileImage} alt="Profile" className="w-28 h-28 rounded-full object-cover mb-6 shadow-xl ring-8 ring-slate-50" />
                )}
                <h1 className="text-4xl font-light tracking-tight text-slate-900 mb-3 font-montserrat">{personalInfo.fullName}</h1>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-600 mb-6">{experience[0]?.position || 'Professional'}</p>

                <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <span>{personalInfo.email}</span>
                    <span className="text-slate-200">|</span>
                    <span>{personalInfo.phone}</span>
                    <span className="text-slate-200">|</span>
                    <span>{personalInfo.location}</span>
                </div>
            </header>

            <div className="space-y-12 max-w-3xl mx-auto w-full">
                {personalInfo.summary && (
                    <section className="text-center">
                        <h2 className="text-xs font-black text-slate-300 uppercase tracking-[0.3em] mb-6">Professional Narrative</h2>
                        <p className="text-[14px] leading-relaxed text-slate-600 font-medium italic">"{personalInfo.summary}"</p>
                    </section>
                )}

                <div className="h-px bg-slate-100 w-full" />

                <section>
                    <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-8 text-center">Work History</h2>
                    <div className="space-y-12">
                        {experience.map((exp: any) => (
                            <div key={exp.id} className="grid grid-cols-12 gap-8">
                                <div className="col-span-3 text-right">
                                    <span className="text-[11px] font-bold text-slate-400 block mb-1">{exp.startDate} - {exp.current ? 'Now' : exp.endDate}</span>
                                    <span className="text-[10px] font-black text-slate-300 uppercase block tracking-wider">{exp.company}</span>
                                </div>
                                <div className="col-span-9 border-l border-slate-100 pl-8 relative">
                                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-primary-500 rounded-full ring-4 ring-white" />
                                    <h3 className="text-lg font-bold text-slate-800 mb-3">{exp.position}</h3>
                                    <ul className="space-y-2">
                                        {exp.description.map((b: string, i: number) => <li key={i} className="text-[13px] text-slate-600 leading-relaxed font-medium">{b}</li>)}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-2 gap-12 pt-8">
                    <section>
                        <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-6">Capabilities</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((s: string) => <span key={s} className="bg-slate-50 text-[10px] font-bold px-3 py-1.5 rounded-full text-slate-600 border border-slate-100">{s}</span>)}
                        </div>
                    </section>
                    <section>
                        <h2 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] mb-6">Education</h2>
                        {education.map((edu: any) => (
                            <div key={edu.id} className="mb-4">
                                <p className="text-sm font-bold text-slate-900">{edu.degree}</p>
                                <p className="text-[11px] text-slate-400 font-medium mt-0.5">{edu.school}</p>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );

    const ExecutiveTemplate = () => (
        <div className="font-serif bg-white flex flex-col flex-1 relative">
            <div className="bg-[#1e293b] text-white p-[25mm] pb-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full -mr-20 -mt-20 blur-3xl opacity-50" />
                <div className="relative z-10 flex justify-between items-center gap-10">
                    <div>
                        <h1 className="text-5xl font-medium tracking-wide text-white mb-3 font-montserrat">{personalInfo.fullName?.toUpperCase()}</h1>
                        <p className="text-blue-200/80 text-xs font-bold tracking-[0.3em] uppercase">{experience[0]?.position || 'Executive Professional'}</p>
                    </div>
                    {personalInfo.profileImage && (
                        <img src={personalInfo.profileImage} alt="Profile" className="w-32 h-32 rounded-lg object-cover ring-1 ring-white/20 shadow-2xl" />
                    )}
                </div>
                <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-4 gap-4 text-[10px] font-medium text-slate-400 tracking-wider font-sans">
                    <span>{personalInfo.email}</span>
                    <span>{personalInfo.phone}</span>
                    <span>{personalInfo.location}</span>
                    <span className="text-right truncate">{personalInfo.website}</span>
                </div>
            </div>

            <div className="p-[25mm] pt-12 grid grid-cols-12 gap-16 flex-1">
                <div className="col-span-8 space-y-12">
                    {personalInfo.summary && (
                        <section>
                            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 font-sans">Professional Narrative</h2>
                            <p className="text-[15px] leading-relaxed text-slate-700 font-medium">{personalInfo.summary}</p>
                        </section>
                    )}

                    <section>
                        <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8 font-sans">Career Trajectory</h2>
                        <div className="space-y-12">
                            {experience.map((exp: any) => (
                                <div key={exp.id} className="experience-item relative pl-8 border-l border-slate-200">
                                    <div className="absolute -left-[4px] top-2 w-2 h-2 bg-slate-800 rotate-45" />
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-xl font-bold text-slate-800">{exp.position}</h3>
                                        <span className="text-[11px] font-bold text-slate-400 font-sans">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                    </div>
                                    <p className="text-xs font-bold text-blue-800 uppercase tracking-widest mb-4 font-sans">{exp.company}</p>
                                    <ul className="space-y-3">
                                        {exp.description.map((b: string, i: number) => (
                                            <li key={i} className="text-[14px] leading-relaxed text-slate-600 flex gap-4">
                                                <span className="text-blue-800/40 text-xs mt-1">■</span>
                                                <span className="flex-1">{b}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="col-span-4 space-y-10 bg-slate-50 p-8 -my-6 rounded-2xl">
                    <section>
                        <h2 className="text-xs font-black text-slate-800 uppercase tracking-[0.2em] mb-6 font-sans">Core Competencies</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((s: string) => <span key={s} className="bg-white text-[10px] font-bold uppercase px-3 py-2 rounded shadow-sm border border-slate-200 text-slate-700 font-sans">{s}</span>)}
                        </div>
                    </section>
                    <section>
                        <h2 className="text-xs font-black text-slate-800 uppercase tracking-[0.2em] mb-6 font-sans">Academic Background</h2>
                        {education.map((edu: any) => (
                            <div key={edu.id} className="mb-6 border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                                <p className="text-sm font-bold text-slate-900">{edu.degree}</p>
                                <p className="text-[10px] text-blue-700 font-bold mt-1 uppercase font-sans">{edu.school}</p>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );

    const TechTemplate = () => (
        <div className="font-sans text-slate-800 bg-white flex flex-col flex-1">
            <div className="p-[25mm] pb-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4 font-montserrat">{personalInfo.fullName}</h1>
                    <div className="flex gap-6 text-xs font-bold text-slate-500 font-mono">
                        <span>{personalInfo.email}</span>
                        <span>//</span>
                        <span>{personalInfo.phone}</span>
                        <span>//</span>
                        <span>{personalInfo.location}</span>
                    </div>
                </div>
                {personalInfo.profileImage && (
                    <img src={personalInfo.profileImage} alt="Profile" className="w-24 h-24 rounded-lg object-cover ring-2 ring-slate-200" />
                )}
            </div>

            <div className="grid grid-cols-12 gap-12 p-[25mm] pt-12 flex-1">
                <div className="col-span-4 space-y-10 pr-8 border-r border-slate-100">
                    <section>
                        <h2 className="text-xs font-black text-primary-600 uppercase tracking-widest mb-6 font-mono border-b-2 border-primary-500 inline-block pb-1">Tech Stack</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map((s: string) => <span key={s} className="bg-slate-900 text-white px-3 py-1.5 rounded-md text-[10px] font-bold shadow-sm">{s}</span>)}
                        </div>
                    </section>
                    <section>
                        <h2 className="text-xs font-black text-primary-600 uppercase tracking-widest mb-6 font-mono border-b-2 border-primary-500 inline-block pb-1">Education</h2>
                        {education.map((edu: any) => (
                            <div key={edu.id} className="mb-6">
                                <p className="text-[12px] font-bold leading-tight">{edu.degree}</p>
                                <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase">{edu.school}</p>
                            </div>
                        ))}
                    </section>
                </div>

                <div className="col-span-8 space-y-12">
                    {personalInfo.summary && (
                        <section className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 font-mono">Professional Narrative</h2>
                            <p className="text-[13px] leading-relaxed text-slate-700 font-medium font-mono">{personalInfo.summary}</p>
                        </section>
                    )}

                    <section>
                        <h2 className="text-xs font-black text-primary-600 uppercase tracking-widest mb-8 font-mono border-b-2 border-primary-500 inline-block pb-1">Commit Log</h2>
                        <div className="space-y-10">
                            {experience.map((exp: any) => (
                                <div key={exp.id} className="relative">
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">{exp.position}</h3>
                                        <span className="text-[11px] font-bold text-slate-400 font-mono bg-slate-100 px-2 py-1 rounded">{exp.startDate} :: {exp.current ? 'HEAD' : exp.endDate}</span>
                                    </div>
                                    <p className="text-xs font-bold text-primary-600 mb-4 font-mono">@ {exp.company}</p>
                                    <ul className="space-y-3">
                                        {exp.description.map((b: string, i: number) => <li key={i} className="text-[13px] leading-relaxed text-slate-600 flex gap-3"><span className="text-primary-500 font-bold font-mono text-xs mt-1">{`>`}</span> {b}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );

    const FresherTemplate = () => (
        <div className="font-sans bg-white flex flex-col flex-1 p-[15mm]">
            <div className="bg-emerald-50/50 rounded-[3rem] p-12 mb-10 text-center border border-emerald-100">
                <div className="flex flex-col items-center">
                    {personalInfo.profileImage && (
                        <img src={personalInfo.profileImage} alt="Profile" className="w-32 h-32 rounded-full object-cover ring-8 ring-white shadow-xl mb-6" />
                    )}
                    <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-2 font-montserrat">{personalInfo.fullName}</h1>
                    <p className="text-emerald-600 font-bold text-sm uppercase tracking-[0.2em] mb-6">{education[0]?.degree || 'Aspiring Professional'}</p>
                    <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-slate-500">
                        <span className="bg-white px-4 py-2 rounded-full shadow-sm">{personalInfo.email}</span>
                        <span className="bg-white px-4 py-2 rounded-full shadow-sm">{personalInfo.phone}</span>
                        <span className="bg-white px-4 py-2 rounded-full shadow-sm">{personalInfo.location}</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 space-y-10 px-4">
                {personalInfo.summary && (
                    <section>
                        <h2 className="text-emerald-600 text-xs font-black uppercase tracking-[0.2em] mb-4 text-center">Professional Narrative</h2>
                        <p className="text-center text-slate-600 leading-relaxed font-medium max-w-2xl mx-auto">{personalInfo.summary}</p>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-10">
                    <section className="bg-white border border-slate-100 p-8 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                        <SectionHeader title="Education" color="text-emerald-600" />
                        {education.map((edu: any) => (
                            <div key={edu.id} className="mb-6 last:mb-0">
                                <h3 className="text-sm font-bold text-slate-900">{edu.school}</h3>
                                <p className="text-xs text-emerald-600 font-medium mt-1">{edu.degree}</p>
                                <p className="text-[10px] text-slate-400 mt-2 font-bold bg-slate-50 inline-block px-2 py-1 rounded">{edu.startDate} — {edu.endDate}</p>
                            </div>
                        ))}
                    </section>
                    <section className="bg-white border border-slate-100 p-8 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                        <SectionHeader title="Skills" color="text-emerald-600" />
                        <div className="flex flex-wrap gap-2">
                            {skills.map((s: string) => <span key={s} className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl text-[11px] font-bold">{s}</span>)}
                        </div>
                    </section>
                </div>

                <section>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex-1 h-px bg-slate-100" />
                        <h2 className="text-emerald-600 text-xs font-black uppercase tracking-[0.2em]">Projects & Experience</h2>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {experience.concat(projects as any).map((item: any) => (
                            <div key={item.id} className="p-6 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors border border-slate-100/50">
                                <h3 className="text-lg font-bold text-slate-900 mb-1">{item.position || item.name}</h3>
                                <p className="text-xs font-bold text-emerald-600 mb-3 uppercase">{item.company || 'Project'}</p>
                                <p className="text-[13px] text-slate-600 leading-relaxed line-clamp-3">{item.description?.[0]}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );

    const ModernTemplate = () => (
        <div className="font-sans text-slate-800 bg-white flex flex-col flex-1 p-[25mm]">
            <header className="flex items-center gap-10 mb-16">
                <div className="shrink-0 relative">
                    <div className="absolute inset-0 bg-indigo-500 rounded-3xl rotate-6 opacity-20" />
                    {personalInfo.profileImage ? (
                        <img src={personalInfo.profileImage} alt="Profile" className="w-32 h-32 rounded-3xl object-cover relative z-10 shadow-xl" />
                    ) : (
                        <div className="w-32 h-32 rounded-3xl bg-indigo-600 flex items-center justify-center relative z-10 text-white shadow-xl"><User size={40} /></div>
                    )}
                </div>
                <div>
                    <h1 className="text-6xl font-black tracking-tight text-slate-900 mb-3 font-montserrat">{personalInfo.fullName}</h1>
                    <p className="text-indigo-600 font-bold uppercase tracking-[0.2em] text-sm">{experience[0]?.position || 'Professional'}</p>
                    <div className="flex gap-6 mt-6 text-xs font-bold text-slate-400">
                        <span>{personalInfo.email}</span>
                        <span>{personalInfo.location}</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-16">
                <div className="col-span-4 space-y-12">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 mb-6">Expertise</h2>
                        <div className="space-y-4">
                            {skills.map((s: string) => (
                                <div key={s} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center">
                                    <span className="text-[11px] font-bold text-slate-700">{s}</span>
                                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                                </div>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 mb-6">Contact</h2>
                        <div className="space-y-4 text-xs font-medium text-slate-600">
                            <div className="flex items-center gap-3"><Mail size={14} className="text-indigo-400" /> {personalInfo.email}</div>
                            <div className="flex items-center gap-3"><Phone size={14} className="text-indigo-400" /> {personalInfo.phone}</div>
                            <div className="flex items-center gap-3"><MapPin size={14} className="text-indigo-400" /> {personalInfo.location}</div>
                        </div>
                    </section>
                </div>

                <div className="col-span-8 space-y-12">
                    {personalInfo.summary && (
                        <section>
                            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 mb-4">Professional Narrative</h2>
                            <p className="text-[15px] leading-relaxed text-slate-600 font-medium italic border-l-4 border-indigo-100 pl-6 py-1">
                                "{personalInfo.summary}"
                            </p>
                        </section>
                    )}

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 mb-8">Role History</h2>
                        <div className="space-y-10">
                            {experience.map((exp: any) => (
                                <div key={exp.id} className="relative pl-8 border-l border-dashed border-slate-200">
                                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white border-2 border-indigo-500 rounded-full" />
                                    <h3 className="text-xl font-bold text-slate-900">{exp.position}</h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 mt-1">{exp.company} <span className="text-indigo-300 mx-2">|</span> {exp.startDate} - {exp.current ? 'Now' : exp.endDate}</p>
                                    <ul className="space-y-2">
                                        {exp.description.map((b: string, i: number) => <li key={i} className="text-[14px] text-slate-600 leading-relaxed">• {b}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );

    const CreativeTemplate = () => (
        <div className="font-sans flex flex-1 overflow-hidden bg-[#fffdfc]">
            <aside className="w-[35%] bg-rose-50/50 p-12 flex flex-col pt-16 border-r border-rose-100">
                {personalInfo.profileImage && (
                    <img src={personalInfo.profileImage} alt="Profile" className="w-40 h-40 rounded-[3rem] object-cover mx-auto mb-10 shadow-xl shadow-rose-200/50 rotate-3 ring-4 ring-white" />
                )}

                <div className="space-y-12 mt-8">
                    <section>
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-rose-400 mb-6 text-center">Contact</h2>
                        <div className="space-y-4 text-center text-xs font-bold text-slate-600">
                            <p>{personalInfo.email}</p>
                            <p>{personalInfo.phone}</p>
                            <p>{personalInfo.location}</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-rose-400 mb-6 text-center">Skills</h2>
                        <div className="flex flex-wrap justify-center gap-2">
                            {skills.map((s: string) => <span key={s} className="bg-white border border-rose-100 text-[10px] font-bold px-3 py-1.5 rounded-full text-slate-600 shadow-sm">{s}</span>)}
                        </div>
                    </section>
                </div>
            </aside>

            <main className="flex-1 p-16 pt-20 space-y-12">
                <div>
                    <h1 className="text-6xl font-black text-slate-900 tracking-tighter mb-2 font-montserrat">{personalInfo.fullName}</h1>
                    <p className="text-xl font-medium text-rose-500 italic">{experience[0]?.position || 'Creative Professional'}</p>
                </div>

                {personalInfo.summary && (
                    <section>
                        <div className="flex items-center gap-4 mb-4">
                            <h2 className="text-xs font-black text-rose-950 uppercase tracking-[0.2em]">Professional Narrative</h2>
                            <div className="h-px bg-rose-100 flex-1" />
                        </div>
                        <p className="text-[15px] leading-loose text-slate-600 font-medium">{personalInfo.summary}</p>
                    </section>
                )}

                <section>
                    <div className="flex items-center gap-4 mb-8">
                        <h2 className="text-xs font-black text-rose-950 uppercase tracking-[0.2em]">Experience</h2>
                        <div className="h-px bg-rose-100 flex-1" />
                    </div>
                    <div className="space-y-12">
                        {experience.map((exp: any) => (
                            <div key={exp.id} className="group">
                                <div className="flex justify-between items-baseline mb-2">
                                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-rose-500 transition-colors">{exp.position}</h3>
                                    <span className="text-xs font-bold text-rose-300">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                                </div>
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{exp.company}</p>
                                <ul className="space-y-2">
                                    {exp.description.map((b: string, i: number) => <li key={i} className="text-[14px] text-slate-600 leading-relaxed font-medium pl-4 border-l-2 border-rose-100">{b}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );

    const ElegantTemplate = () => (
        <div className="font-serif text-slate-900 bg-[#f8f8f8] flex flex-col flex-1">
            <header className="bg-white p-[25mm] pb-16 text-center border-b border-stone-100">
                <h1 className="text-6xl font-thin tracking-widest uppercase mb-6 text-stone-800 font-montserrat">{personalInfo.fullName}</h1>
                <div className="flex justify-center items-center gap-8 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400">
                    <span>{personalInfo.location}</span>
                    <span className="w-1 h-1 bg-stone-300 rounded-full" />
                    <span>{experience[0]?.position || 'Professional'}</span>
                </div>
            </header>

            <div className="flex-1 p-[25mm] pt-16 grid grid-cols-12 gap-16">
                <div className="col-span-8 space-y-16">
                    {personalInfo.summary && (
                        <section>
                            <h2 className="text-xs font-black text-stone-900 uppercase tracking-[0.2em] mb-6 border-b border-stone-200 pb-2">Professional Narrative</h2>
                            <p className="text-[15px] leading-[1.8] text-stone-600 italic">{personalInfo.summary}</p>
                        </section>
                    )}

                    <section>
                        <h2 className="text-xs font-black text-stone-900 uppercase tracking-[0.2em] mb-10 border-b border-stone-200 pb-2">Experience</h2>
                        <div className="space-y-12">
                            {experience.map((exp: any) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-2">
                                        <h3 className="text-xl font-medium text-stone-800 tracking-wide font-sans">{exp.position}</h3>
                                        <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">{exp.startDate} - {exp.current ? 'Now' : exp.endDate}</span>
                                    </div>
                                    <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-4">{exp.company}</p>
                                    <ul className="space-y-3">
                                        {exp.description.map((b: string, i: number) => <li key={i} className="text-[14px] text-stone-600 leading-relaxed">• {b}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="col-span-4 space-y-12 pt-2">
                    <section>
                        <h2 className="text-xs font-black text-stone-900 uppercase tracking-[0.2em] mb-6 border-b border-stone-200 pb-2">Details</h2>
                        <div className="space-y-3 text-xs font-medium text-stone-600">
                            <p>{personalInfo.email}</p>
                            <p>{personalInfo.phone}</p>
                            <p>{personalInfo.website}</p>
                        </div>
                    </section>
                    <section>
                        <h2 className="text-xs font-black text-stone-900 uppercase tracking-[0.2em] mb-6 border-b border-stone-200 pb-2">Proficiency</h2>
                        <div className="flex flex-wrap gap-y-3 gap-x-2">
                            {skills.map((s: string) => <span key={s} className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">{s}</span>)}
                        </div>
                    </section>
                    <section>
                        <h2 className="text-xs font-black text-stone-900 uppercase tracking-[0.2em] mb-6 border-b border-stone-200 pb-2">Education</h2>
                        {education.map((edu: any) => (
                            <div key={edu.id} className="mb-4">
                                <p className="text-sm font-bold text-stone-800">{edu.degree}</p>
                                <p className="text-[11px] text-stone-500 uppercase mt-1 tracking-wide">{edu.school}</p>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );

    const AcademicTemplate = () => (
        <div className="font-serif text-slate-800 bg-white p-[25mm] space-y-10 flex flex-col flex-1">
            <header className="border-b-2 border-slate-900 pb-8 mb-8 text-center">
                <h1 className="text-4xl font-bold text-slate-900 mb-4 uppercase tracking-wide">{personalInfo.fullName}</h1>
                <div className="flex justify-center gap-6 text-sm text-slate-600 font-medium">
                    <span>{personalInfo.email}</span>
                    <span>•</span>
                    <span>{personalInfo.phone}</span>
                    <span>•</span>
                    <span>{personalInfo.location}</span>
                </div>
            </header>

            <div className="space-y-8">
                {personalInfo.summary && (
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 bg-slate-100 inline-block px-2 py-1">Professional Narrative</h2>
                        <p className="text-sm leading-relaxed text-slate-700 text-justify">{personalInfo.summary}</p>
                    </section>
                )}

                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 bg-slate-100 inline-block px-2 py-1">Education</h2>
                    <div className="space-y-4">
                        {education.map((edu: any) => (
                            <div key={edu.id}>
                                <div className="flex justify-between font-bold text-slate-900">
                                    <h3>{edu.school}</h3>
                                    <span>{edu.startDate} – {edu.endDate}</span>
                                </div>
                                <p className="italic text-slate-700">{edu.degree}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 bg-slate-100 inline-block px-2 py-1">Research & Experience</h2>
                    <div className="space-y-6">
                        {experience.map((exp: any) => (
                            <div key={exp.id}>
                                <div className="flex justify-between font-bold text-slate-900 mb-1">
                                    <h3>{exp.position}, {exp.company}</h3>
                                    <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                                </div>
                                <ul className="list-disc ml-5 space-y-1">
                                    {exp.description.map((b: string, i: number) => <li key={i} className="text-sm text-slate-700 pl-2">{b}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4 bg-slate-100 inline-block px-2 py-1">Skills</h2>
                    <p className="text-sm text-slate-700 leading-relaxed">{skills.join(', ')}</p>
                </section>
            </div>
        </div>
    );

    const renderTemplate = () => {
        switch (template) {
            case 'tech': return <TechTemplate />;
            case 'fresher': return <FresherTemplate />;
            case 'modern': return <ModernTemplate />;
            case 'creative': return <CreativeTemplate />;
            case 'minimal': return <MinimalTemplate />;
            case 'executive': return <ExecutiveTemplate />;
            case 'elegant': return <ElegantTemplate />;
            case 'academic': return <AcademicTemplate />;
            default: return <ProfessionalTemplate />;
        }
    };

    const Watermark = ({ top }: { top: string }) => (
        <div className="absolute left-0 w-full flex justify-center pointer-events-none pb-4" style={{ top: `calc(${top} - 15mm)` }}>
            <span className="text-[9px] font-black text-slate-200 uppercase tracking-[0.7em] opacity-20 font-inter">KS Resume Builder</span>
        </div>
    );

    return (
        <div className="resume-content bg-white rounded-none w-[210mm] mx-auto min-h-[297mm] overflow-visible flex flex-col pt-0 relative print:shadow-none print:bg-white shadow-[0_50px_100px_rgba(0,0,0,0.1)]">
            <div className="flex-1 w-full flex flex-col items-stretch relative z-10 print:bg-white">{renderTemplate()}</div>
            <div className="absolute inset-0 pointer-events-none z-0 print:hidden overflow-visible">
                {[297, 594, 891].map(pos => (
                    <div key={pos} className="absolute w-full flex items-center gap-4" style={{ top: `${pos}mm` }}>
                        <div className="h-[1px] flex-1 bg-slate-100 border-t border-dashed border-slate-200" />
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] bg-white px-4 py-1 rounded-full border border-slate-50">Page Break</span>
                        <div className="h-[1px] flex-1 bg-slate-100 border-t border-dashed border-slate-200" />
                        <Watermark top={`${pos}mm`} />
                    </div>
                ))}
            </div>
            <div className="hidden print:block absolute inset-0 pointer-events-none">
                <Watermark top="297mm" />
                <Watermark top="594mm" />
            </div>
        </div>
    );
};

export default ResumePreview;
