import { useResumeStore } from '../../store/resumeStore';
import type { ResumeDocument } from '../../types';
import ProfessionalTemplate from './Templates/ProfessionalTemplate';
// Import other templates as we build them

const MasterResumeRenderer = () => {
    const { document, resumeData } = useResumeStore();

    if (!document || !document.pages) return null;

    return (
        <div className="print-container">
            {document.pages.map((page, index) => (
                <div
                    key={page.pageIndex}
                    id={`page-${page.pageIndex}`}
                    className="resume-page-a4 relative bg-white shadow-2xl mb-8 mx-auto print:shadow-none print:mb-0 print:mx-0 overflow-hidden"
                    style={{
                        width: '210mm',
                        height: '297mm',
                        pageBreakAfter: index < document.pages.length - 1 ? 'always' : 'auto'
                    }}
                >
                    <TemplateDispatcher
                        templateId={document.templateId}
                        page={page}
                        data={resumeData}
                    />
                </div>
            ))}
        </div>
    );
};

const TemplateDispatcher = ({ templateId, page, data }: { templateId: string, page: any, data: any }) => {
    switch (templateId) {
        case 'professional':
            return <ProfessionalTemplate page={page} data={data} />;
        default:
            return <ProfessionalTemplate page={page} data={data} />;
    }
};

export default MasterResumeRenderer;
