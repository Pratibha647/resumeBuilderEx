"use client";
import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react"; // ✅ Corrected imports
import { formatYearMonth } from "../utils/helper";

const sectionTitleClass = "text-[12px] font-bold uppercase tracking-widest text-slate-800 mb-4 pb-2 border-b-2 border-slate-100";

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
      className="resume-section bg-white font-sans text-black max-w-4xl mx-auto"
      style={{
        transform: containerWidth > 0 ? `scale(${scale})` : undefined,
        transformOrigin: "top left",
        width: containerWidth > 0 ? `${baseWidth}px` : undefined,
        height: "1123px",
        overflow: "hidden",
      }}
    >
      <div className="flex h-full min-h-[1123px]">
        {/* SIDEBAR */}
        <div className="w-[35%] bg-slate-900 text-slate-300 p-8 flex flex-col gap-8 h-[1123px]">
          {/* Header Section */}
          <div className="mb-2">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
              {profileInfo.fullName || "Your Name"}
            </h1>
            <p className="text-[13px] font-semibold tracking-widest text-indigo-400 uppercase mb-6">
              {profileInfo.designation || "Job Title"}
            </p>

            <div className="flex flex-col gap-3 text-[11px] font-medium border-t border-slate-700 pt-6">
              {contactInfo.phone && <span className="flex items-center gap-2"><div className="w-5" />{contactInfo.phone}</span>}
              {contactInfo.email && (
                <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <div className="w-5" />{contactInfo.email}
                </a>
              )}
              {contactInfo.linkedin && (
                <a href={contactInfo.linkedin} className="flex items-center gap-2 hover:text-white transition-colors">
                  <div className="w-5" />LinkedIn
                </a>
              )}
              {contactInfo.github && (
                <a href={contactInfo.github} className="flex items-center gap-2 hover:text-white transition-colors">
                  <div className="w-5"><Github size={12} /></div> GitHub
                </a>
              )}
              {contactInfo.website && (
                <a href={contactInfo.website} className="flex items-center gap-2 hover:text-white transition-colors">
                  <div className="w-5"><ExternalLink size={12} /></div> Portfolio
                </a>
              )}
            </div>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-white mb-4 pb-2 border-b border-slate-700">
                Skills
              </h2>
              <div className="flex flex-col gap-3 text-[11px]">
                {skills.map((skill, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-slate-200">
                      <span>{skill.name}</span>
                      {skill.progress > 0 && <span className="opacity-60">{skill.progress}%</span>}
                    </div>
                    {skill.progress > 0 && (
                      <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${skill.progress}%` }}></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section>
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-white mb-4 pb-2 border-b border-slate-700">
                Languages
              </h2>
              <div className="flex flex-col gap-3 text-[11px]">
                {languages.map((lang, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-slate-200">
                      <span>{lang.name}</span>
                    </div>
                    {lang.progress > 0 && (
                      <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${lang.progress}%` }}></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* MAIN CONTENT */}
        <div className="w-[65%] bg-white p-8 h-[1123px]">
          {/* Summary */}
          {profileInfo.summary && (
            <section className="mb-8">
              <h2 className={sectionTitleClass}>Summary</h2>
              <p className="text-[12px] text-slate-600 leading-relaxed font-light">{profileInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {workExperience.length > 0 && (
            <section className="mb-8">
              <h2 className={sectionTitleClass}>Experience</h2>
              <div className="space-y-5">
                {workExperience.map((exp, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex flex-col mb-2">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-[13px] text-slate-800">{exp.role}</h3>
                        <span className="text-[11px] font-medium text-indigo-600">
                          {formatYearMonth(exp.startDate)} - {formatYearMonth(exp.endDate)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center mt-0.5">
                        <p className="text-[12px] font-medium text-slate-600">{exp.company}</p>
                        {exp.location && <p className="text-[10px] text-slate-400">{exp.location}</p>}
                      </div>
                    </div>
                    {exp.technologies && (
                      <p className="bg-slate-50 text-[10px] font-mono px-2 py-1 rounded text-slate-500 border border-slate-100 mb-2 inline-block">
                        {exp.technologies}
                      </p>
                    )}
                    <ul className="list-inside text-[11px] text-slate-600 space-y-1.5 leading-relaxed marker:text-indigo-400">
                      {exp.description?.split("\n").map((line, i) => (
                        <li key={i} className="flex gap-2 items-start">
                          <span className="text-indigo-400 mt-0.5">•</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section className="mb-8">
              <h2 className={sectionTitleClass}>Education</h2>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-[13px] text-slate-800">{edu.degree}</h3>
                      <p className="text-[12px] font-medium text-slate-600 mt-0.5">{edu.institution}</p>
                    </div>
                    <div className="text-[11px] text-indigo-600 font-medium">
                      {edu.startDate} - {edu.endDate}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-8">
              <h2 className={sectionTitleClass}>Projects</h2>
              <div className="space-y-5">
                {projects.map((proj, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-bold text-[13px] text-slate-800">{proj.title}</h3>
                      {proj.link && (
                        <a href={proj.link} className="text-indigo-600 text-[11px] font-medium hover:underline">
                          {proj.linkType || "View Project"}
                        </a>
                      )}
                    </div>
                    {proj.technologies && (
                      <p className="bg-slate-50 text-[10px] font-mono px-2 py-1 rounded text-slate-500 border border-slate-100 mb-2 inline-block">
                        {proj.technologies}
                      </p>
                    )}
                    <p className="text-[11px] text-slate-600 leading-relaxed mb-2">{proj.description}</p>
                    <div className="flex gap-4 text-[10px] font-medium text-slate-400">
                      {proj.github && (
                        <a href={proj.github} className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                          <Github size={12} /> Source Code
                        </a>
                      )}
                      {proj.liveDemo && (
                        <a href={proj.liveDemo} className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                          <ExternalLink size={12} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications and Interests */}
          <div className="grid grid-cols-2 gap-6">
            {certifications.length > 0 && (
              <section>
                <h2 className={sectionTitleClass}>Certifications</h2>
                <div className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="text-[11px]">
                      <h3 className="font-bold text-slate-800">{cert.title}</h3>
                      <p className="text-slate-600 mt-0.5">{cert.issuer}</p>
                      {cert.year && <p className="text-slate-400">{cert.year}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {interests.length > 0 && (
              <section>
                <h2 className={sectionTitleClass}>Interests</h2>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {interests.map((interest, idx) => (
                    <div
                      key={idx}
                      className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded font-medium"
                    >
                      {interest}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateTwo;
