import { X, Printer, Download } from "lucide-react";
import {
  profile,
  education,
  experience,
  projects,
  competencies,
  coCurricular,
  certifications
} from "../data.js";

function CVSectionHeading({ title }) {
  return (
    <div className="mt-2 mb-0.5">
      <h2 className="text-[10.5px] font-bold uppercase tracking-normal text-black leading-tight">
        {title}
      </h2>
      <div className="border-b border-black mt-0.5" />
    </div>
  );
}

function CVModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  const cvCertifications = certifications.filter((cert) => cert.inCv !== false);

  return (
    <div
      className={
        isOpen
          ? "fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto cv-modal-overlay print:static print:block print:p-0 print:m-0 print:overflow-visible"
          : "hidden print:block print:static"
      }
    >
      {/* Modal Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-ink/50 dark:bg-black/75 backdrop-blur-xs print:hidden"
          onClick={onClose}
        />
      )}

      {/* Modal Dialog Box */}
      <div
        id="printable-cv-dialog"
        role={isOpen ? "dialog" : undefined}
        aria-modal={isOpen ? "true" : undefined}
        aria-label="Curriculum Vitae"
        className={
          isOpen
            ? "relative z-10 w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-2xl border border-hairline bg-white text-black shadow-2xl p-4 sm:p-8 print:border-none print:shadow-none print:p-0 print:m-0 print:max-h-none print:overflow-visible print:w-full print:max-w-full"
            : "w-full bg-white text-black p-0 m-0 border-none shadow-none"
        }
      >
        {/* Action Toolbar (hidden on print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 mb-5 print:hidden print-hidden font-sans">
          <span className="font-mono text-xs text-slate-600">
            1-page CV preview · {profile.name}
          </span>
          <div className="flex items-center gap-2">
            <a
              href={profile.cvPdf}
              download="Md-Rafatullah-CV.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-100"
            >
              <Download className="h-4 w-4 text-slate-600" strokeWidth={1.5} />
              Download PDF
            </a>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1b5e4a] px-3.5 text-xs font-medium text-white transition-colors duration-150 hover:opacity-90 cursor-pointer"
            >
              <Printer className="h-4 w-4" strokeWidth={1.5} />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-150 hover:bg-slate-100 cursor-pointer"
              aria-label="Close resume"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* 1-PAGE PRINTABLE CV DOCUMENT */}
        <div
          id="printable-cv"
          className="cv-document bg-white text-black mx-auto max-w-[780px] text-[9.8px] leading-[1.24] print:max-w-none print:w-full print:p-0 print:m-0"
          style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
        >
          {/* HEADER */}
          <div className="cv-section flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-[22px] sm:text-[24px] font-bold uppercase tracking-tight text-black leading-none">
                {profile.cvName}
              </h1>
              <p className="text-[11px] font-bold text-black mt-0.5">
                {profile.cvTitle}
              </p>
              <div className="mt-1 text-[9.8px] text-black leading-[1.3]">
                <div>
                  {profile.phoneHref} | {profile.email}
                </div>
                <div>
                  {profile.cvLocation} |{" "}
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 underline"
                  >
                    {profile.linkedinLabel}
                  </a>
                  {profile.github && (
                    <>
                      {" "}
                      |{" "}
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 underline"
                      >
                        {profile.githubLabel || "github.com/MdRafatullah"}
                      </a>
                    </>
                  )}{" "}
                  |{" "}
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 underline"
                  >
                    {profile.websiteLabel}
                  </a>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <img
                src={profile.cvPhoto}
                alt={profile.name}
                className="w-[74px] h-[85px] object-cover object-top border border-slate-200"
              />
            </div>
          </div>

          {/* CAREER OBJECTIVE */}
          <div className="cv-section">
            <CVSectionHeading title="Career Objective" />
            <p className="text-[9.8px] leading-[1.24] text-black">
              {profile.careerObjective}
            </p>
          </div>

          {/* EDUCATION */}
          <div className="cv-section">
            <CVSectionHeading title="Education" />
            <div className="space-y-1">
              {education.map((edu) => (
                <div key={edu.institution} className="text-[9.8px] leading-[1.24]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-bold text-black">{edu.institution}</strong> | {edu.location}
                    </span>
                    <strong className="font-bold text-black shrink-0">{edu.period}</strong>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span>{edu.degree}</span>
                    <strong className="font-bold text-black shrink-0">
                      {edu.cvResult || edu.result}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* EXPERIENCE */}
          <div className="cv-section">
            <CVSectionHeading title="Experience" />
            <div className="space-y-1">
              {experience.map((item) => (
                <div key={item.organization} className="text-[9.8px] leading-[1.24]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-bold text-black">{item.role}</strong> |{" "}
                      <strong className="font-bold text-black">{item.organization}</strong>,{" "}
                      {item.cvLocation || item.location}
                    </span>
                    <strong className="font-bold text-black shrink-0">{item.period}</strong>
                  </div>
                  <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-black">
                    {(item.cvBullets || item.highlights).map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* PROJECTS */}
          <div className="cv-section">
            <CVSectionHeading title="Projects" />
            <div className="space-y-1">
              {projects.map((proj) => (
                <div key={proj.id} className="text-[9.8px] leading-[1.24]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span>
                      <strong className="font-bold text-black">{proj.title}</strong> |{" "}
                      {proj.cvType || proj.type}{" "}
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-700 underline ml-1"
                      >
                        {proj.liveLabel}
                      </a>
                      {proj.repoUrl && (
                        <>
                          {" · "}
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-700 underline"
                          >
                            {proj.repoLabel || "GitHub"}
                          </a>
                        </>
                      )}
                    </span>
                    <strong className="font-bold text-black shrink-0">{proj.year}</strong>
                  </div>
                  <div className="text-[9.5px]">
                    <strong className="font-bold text-black">Tools:</strong>{" "}
                    {(proj.cvTools || proj.tools).join(", ")}
                  </div>
                  <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-black">
                    {(proj.cvBullets || proj.bulletPoints).map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* CORE COMPETENCIES */}
          <div className="cv-section">
            <CVSectionHeading title="Core Competencies" />
            <div className="space-y-0.5 text-[9.8px] leading-[1.24]">
              {competencies.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-[122px_1fr] items-baseline gap-2"
                >
                  <strong className="font-bold text-black">
                    {group.cvCategory || group.category}
                  </strong>
                  <span className="text-black">{group.cvLine}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CO-CURRICULAR ACTIVITIES */}
          <div className="cv-section">
            <CVSectionHeading title="Co-Curricular Activities" />
            <div className="text-[9.8px] leading-[1.24]">
              <div className="flex items-baseline justify-between gap-2">
                <span>
                  <strong className="font-bold text-black">{coCurricular.role}</strong> |{" "}
                  <strong className="font-bold text-black">{coCurricular.organization}</strong>
                </span>
                <strong className="font-bold text-black shrink-0">{coCurricular.period}</strong>
              </div>
              <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-black">
                {coCurricular.initiatives.map((init) => (
                  <li key={init.name}>
                    <strong className="font-bold text-black">{init.name}:</strong> {init.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div className="cv-section">
            <CVSectionHeading title="Certifications" />
            <div className="space-y-0.5 text-[9.8px] leading-[1.24]">
              {cvCertifications.map((cert) => (
                <div key={cert.title} className="flex items-baseline justify-between gap-2">
                  <span>
                    <strong className="font-bold text-black">{cert.title}</strong> |{" "}
                    <strong className="font-bold text-black">{cert.issuer}</strong>
                  </span>
                  <strong className="font-bold text-black shrink-0">{cert.year}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CVModal;
