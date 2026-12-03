
// const MinimalTemplate = ({ data, accentColor }) => {
//     const formatDate = (dateStr) => {
//         if (!dateStr) return "";
//         const [year, month] = dateStr.split("-");
//         return new Date(year, month - 1).toLocaleDateString("en-US", {
//             year: "numeric",
//             month: "short"
//         });
//     };

//     return (
//         <div className="max-w-4xl mx-auto p-8 bg-white text-gray-900 font-light">
//             {/* Header */}
//             <header className="mb-10">
//                 <h1 className="text-4xl font-thin mb-4 tracking-wide">
//                     {data.personal_info?.full_name || "Your Name"}
//                 </h1>

//                 <div className="flex flex-wrap gap-6 text-sm text-gray-600">
//                     {data.personal_info?.email && <span>{data.personal_info.email}</span>}
//                     {data.personal_info?.phone && <span>{data.personal_info.phone}</span>}
//                     {data.personal_info?.location && <span>{data.personal_info.location}</span>}
//                     {data.personal_info?.linkedin && (
//                         <span className="break-all">{data.personal_info.linkedin}</span>
//                     )}
//                     {data.personal_info?.website && (
//                         <span className="break-all">{data.personal_info.website}</span>
//                     )}
//                 </div>
//             </header>

//             {/* Professional Summary */}
//             {data.professional_summary && (
//                 <section className="mb-10">
//                     <p className=" text-gray-700">
//                         {data.professional_summary}
//                     </p>
//                 </section>
//             )}

//             {/* Experience */}
//             {data.experience && data.experience.length > 0 && (
//                 <section className="mb-10">
//                     <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
//                         Experience
//                     </h2>

//                     <div className="space-y-6">
//                         {data.experience.map((exp, index) => (
//                             <div key={index}>
//                                 <div className="flex justify-between items-baseline mb-1">
//                                     <h3 className="text-lg font-medium">{exp.position}</h3>
//                                     <span className="text-sm text-gray-500">
//                                         {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
//                                     </span>
//                                 </div>
//                                 <p className="text-gray-600 mb-2">{exp.company}</p>
//                                 {exp.description && (
//                                     <div className="text-gray-700 leading-relaxed whitespace-pre-line">
//                                         {exp.description}
//                                     </div>
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             )}

//             {/* Projects */}
//             {data.project && data.project.length > 0 && (
//                 <section className="mb-10">
//                     <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
//                         Projects
//                     </h2>

//                     <div className="space-y-4">
//                         {data.project.map((proj, index) => (
//                             <div key={index} className="flex flex-col gap-2 justify-between items-baseline">
//                                 <h3 className="text-lg font-medium ">{proj.name}</h3>
//                                 <p className="text-gray-600">{proj.description}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             )}

//             {/* Education */}
//             {data.education && data.education.length > 0 && (
//                 <section className="mb-10">
//                     <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
//                         Education
//                     </h2>

//                     <div className="space-y-4">
//                         {data.education.map((edu, index) => (
//                             <div key={index} className="flex justify-between items-baseline">
//                                 <div>
//                                     <h3 className="font-medium">
//                                         {edu.degree} {edu.field && `in ${edu.field}`}
//                                     </h3>
//                                     <p className="text-gray-600">{edu.institution}</p>
//                                     {edu.gpa && <p className="text-sm text-gray-500">GPA: {edu.gpa}</p>}
//                                 </div>
//                                 <span className="text-sm text-gray-500">
//                                     {formatDate(edu.graduation_date)}
//                                 </span>
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             )}

//             {/* Skills */}
//             {data.skills && data.skills.length > 0 && (
//                 <section>
//                     <h2 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: accentColor }}>
//                         Skills
//                     </h2>

//                     <div className="text-gray-700">
//                         {data.skills.join(" • ")}
//                     </div>
//                 </section>
//             )}
//         </div>
//     );
// }

// export default MinimalTemplate;

const MinimalTemplate = ({ data, accentColor }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const [year, month] = dateStr.split("-");
        return new Date(year, month - 1).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short"
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-8 bg-white text-gray-900 font-light overflow-x-hidden">
            {/* Header */}
            <header className="mb-8 sm:mb-10">
                <h1 className="text-2xl sm:text-4xl font-thin mb-3 sm:mb-4 tracking-wide break-words">
                    {data.personal_info?.full_name || "Your Name"}
                </h1>

                <div className="flex flex-wrap gap-3 sm:gap-6 text-xs sm:text-sm text-gray-600">
                    {data.personal_info?.email && (
                        <span className="break-all">{data.personal_info.email}</span>
                    )}
                    {data.personal_info?.phone && (
                        <span className="break-all">{data.personal_info.phone}</span>
                    )}
                    {data.personal_info?.location && (
                        <span className="break-words">{data.personal_info.location}</span>
                    )}
                    {data.personal_info?.linkedin && (
                        <span className="break-all">{data.personal_info.linkedin}</span>
                    )}
                    {data.personal_info?.website && (
                        <span className="break-all">{data.personal_info.website}</span>
                    )}
                </div>
            </header>

            {/* Professional Summary */}
            {data.professional_summary && (
                <section className="mb-8 sm:mb-10">
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                        {data.professional_summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
                <section className="mb-8 sm:mb-10">
                    <h2 className="text-xs sm:text-sm uppercase tracking-widest mb-4 sm:mb-6 font-medium" style={{ color: accentColor }}>
                        Experience
                    </h2>

                    <div className="space-y-6">
                        {data.experience.map((exp, index) => (
                            <div key={index} className="min-w-0">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-2 mb-1">
                                    <h3 className="text-base sm:text-lg font-medium break-words">{exp.position}</h3>
                                    <span className="text-xs sm:text-sm text-gray-500 shrink-0">
                                        {formatDate(exp.start_date)} - {exp.is_current ? "Present" : formatDate(exp.end_date)}
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600 mb-2 break-words">{exp.company}</p>
                                {exp.description && (
                                    <div className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line break-words">
                                        {exp.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {data.project && data.project.length > 0 && (
                <section className="mb-8 sm:mb-10">
                    <h2 className="text-xs sm:text-sm uppercase tracking-widest mb-4 sm:mb-6 font-medium" style={{ color: accentColor }}>
                        Projects
                    </h2>

                    <div className="space-y-4">
                        {data.project.map((proj, index) => (
                            <div key={index} className="flex flex-col gap-1 min-w-0">
                                <h3 className="text-base sm:text-lg font-medium break-words">{proj.name}</h3>
                                <p className="text-xs sm:text-sm text-gray-600 break-words">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
                <section className="mb-8 sm:mb-10">
                    <h2 className="text-xs sm:text-sm uppercase tracking-widest mb-4 sm:mb-6 font-medium" style={{ color: accentColor }}>
                        Education
                    </h2>

                    <div className="space-y-4">
                        {data.education.map((edu, index) => (
                            <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 sm:gap-2 min-w-0">
                                <div className="min-w-0">
                                    <h3 className="text-sm sm:text-base font-medium break-words">
                                        {edu.degree} {edu.field && `in ${edu.field}`}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 break-words">{edu.institution}</p>
                                    {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                                </div>
                                <span className="text-xs sm:text-sm text-gray-500 shrink-0">
                                    {formatDate(edu.graduation_date)}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills && data.skills.length > 0 && (
                <section>
                    <h2 className="text-xs sm:text-sm uppercase tracking-widest mb-4 sm:mb-6 font-medium" style={{ color: accentColor }}>
                        Skills
                    </h2>

                    <div className="text-xs sm:text-sm text-gray-700 break-words">
                        {data.skills.join(" • ")}
                    </div>
                </section>
            )}
        </div>
    );
};

export default MinimalTemplate;