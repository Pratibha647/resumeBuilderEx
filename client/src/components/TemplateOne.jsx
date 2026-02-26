import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, Github, Globe, ExternalLink } from "lucide-react";
import { Linkedin } from "lucide-react";
import { formatYearMonth } from "../utils/helper";

const sectionTitleClass =
  "text-[12px] font-bold uppercase tracking-widest text-slate-800 mb-3 pb-1 border-b border-slate-200";

const TemplateTwo = ({ resumeData = {}, containerWidth }) => {
  const {
    profileInfo = {},
    contactInfo = {},
    education = [],
    languages = [],
    workExperience = [],
    projects = [],
    skills = [],
    certifications = [],
    interests = [],
  } = resumeData;

  const resumeRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(800);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (resumeRef.current && containerWidth > 0) {
      const actualWidth = resumeRef.current.offsetWidth;
      setBaseWidth(actualWidth);
      setScale(containerWidth / actualWidth);
    }
  }, [containerWidth]);

  return (
    <div
      ref={resumeRef}
      className="resume-section p-4 bg-white font-sans text-black max-w-4xl mx-auto"
      style={{
        transform: containerWidth > 0 ? `scale(${scale})` : undefined,
        transformOrigin: "top left",
        width: containerWidth > 0 ? `${baseWidth}px` : undefined,
        height: "1123px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 mb-1">{profileInfo.fullName || "Your Name"}</h1>
        <p className="text-sm font-semibold tracking-wider text-emerald-600 uppercase mb-3">{profileInfo.designation || "Job Title"}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 font-medium">
          {contactInfo.phone && <span className="flex items-center gap-1"><Phone size={10} /> {contactInfo.phone}</span>}
          {contactInfo.email && (
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
              <Mail size={10} /> {contactInfo.email}
            </a>
          )}
          {contactInfo.linkedin && (
            <a href={contactInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
              <Linkedin size={10} /> LinkedIn
            </a>
          )}
          {contactInfo.github && (
            <a href={contactInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
              <Github size={10} /> GitHub
            </a>
          )}
          {contactInfo.website && (
            <a href={contactInfo.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
              <Globe size={10} /> Portfolio
            </a>
          )}
        </div>
      </div>

      <hr className="border-t-2 border-slate-100 mb-5" />

      {/* Summary */}
      {profileInfo.summary && (
        <section className="mb-6">
          <p className="text-[12px] text-slate-600 leading-relaxed font-light">{profileInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {workExperience.length > 0 && (
        <section className="mb-6">
          <h2 className={sectionTitleClass}>Experience</h2>
          <div className="space-y-4">
            {workExperience.map((exp, idx) => (
              <div key={idx} className="group relative">
                <div className="flex justify-between items-baseline mb-1">
                  <div>
                    <h3 className="font-semibold text-[13px] text-slate-800 tracking-wide">{exp.role}</h3>
                    <p className="text-[11px] font-medium text-emerald-600 mb-2">{exp.company}</p>
                  </div>
                  <div className="text-[11px] text-right text-slate-500 font-medium">
                    <p>
                      {formatYearMonth(exp.startDate)} - {formatYearMonth(exp.endDate)}
                    </p>
                    {exp.location && <p className="text-[10px] text-slate-400 mt-0.5">{exp.location}</p>}
                  </div>
                </div>
                {exp.technologies && (
                  <p className="bg-slate-50 text-[10px] font-mono px-2 py-1 rounded-md text-slate-600 border border-slate-100 mb-2 inline-block">
                    {exp.technologies}
                  </p>
                )}
                <ul className="list-inside text-[11px] text-slate-600 space-y-1.5 leading-relaxed marker:text-emerald-400">
                  {exp.description?.split("\n").map((line, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className={sectionTitleClass}>Projects</h2>
          <div className="space-y-4">
            {projects.map((proj, idx) => (
              <div key={idx} className="group relative">
                <div className="flex justify-between items-center mb-1.5">
                  <h3 className="font-semibold text-[13px] text-slate-800 tracking-wide">{proj.title}</h3>
                  {proj.link && (
                    <a href={proj.link} className="text-emerald-600 text-[11px] font-medium hover:text-emerald-700 hover:underline transition-all">
                      {proj.linkType || "View Project"}
                    </a>
                  )}
                </div>
                {proj.technologies && (
                  <p className="bg-slate-50 text-[10px] font-mono px-2 py-1 rounded-md text-slate-600 border border-slate-100 mb-2 inline-block">
                    {proj.technologies}
                  </p>
                )}
                <p className="text-[11px] text-slate-600 leading-relaxed mb-2">{proj.description}</p>
                <div className="flex gap-4 text-[10px] font-medium text-slate-500">
                  {proj.github && (
                    <a href={proj.github} className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
                      <Github size={12} /> Source Code
                    </a>
                  )}
                  {proj.liveDemo && (
                    <a href={proj.liveDemo} className="flex items-center gap-1 hover:text-emerald-600 transition-colors">
                      <ExternalLink size={12} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className={sectionTitleClass}>Skills</h2>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {skills.map((skill, idx) => {
              return (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-md font-medium bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm"
                >
                  {skill.name}
                  {skill.progress > 0 && (
                    <span className="ml-1 opacity-70 font-normal">({skill.progress}%)</span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className={sectionTitleClass}>Education</h2>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-[13px] text-slate-800 tracking-wide">{edu.degree}</h3>
                  <p className="text-[11px] font-medium text-emerald-600">{edu.institution}</p>
                </div>
                <div className="text-[11px] text-slate-500 font-medium text-right">
                  {edu.startDate} - {edu.endDate}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Grid for smaller bottom sections */}
      <div className="grid grid-cols-2 gap-8 mb-6">
        {/* Languages */}
        {languages.length > 0 && (
          <section>
            <h2 className={sectionTitleClass}>Languages</h2>
            <div className="space-y-3">
              {languages.map((lang, idx) => (
                <div key={idx} className="flex flex-col gap-1 text-[11px]">
                  <span className="font-medium text-slate-700">{lang.name}</span>
                  {lang.progress > 0 && (
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${lang.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <section>
            <h2 className={sectionTitleClass}>Certifications</h2>
            <div className="space-y-3">
              {certifications.map((cert, idx) => (
                <div key={idx} className="text-[11px]">
                  <h3 className="font-semibold text-slate-800">{cert.title}</h3>
                  <p className="text-emerald-600 font-medium mb-0.5">{cert.issuer}</p>
                  {cert.year && <p className="text-slate-400">{cert.year}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interests */}
      {interests.length > 0 && (
        <section className="mb-6">
          <h2 className={sectionTitleClass}>Interests</h2>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {interests.map((interest, idx) => (
              <div
                key={idx}
                className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1.5 rounded-full font-medium"
              >
                {interest}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default TemplateTwo;
