import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export const Progress = ({ progress, color }) => (
  <div className="w-full h-1.5 bg-gray-200 mt-2 mb-1 rounded-full overflow-hidden">
    <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress * 20}%`, backgroundColor: color }} />
  </div>
);

export const ActionLink = ({ icon, link, bgColor }) => (
  <div className="flex items-center gap-2 mt-2">
    <div className="w-6 h-6 rounded-md flex items-center justify-center text-white" style={{ backgroundColor: bgColor }}>
      {icon}
    </div>
    <p className="text-sm font-medium text-slate-600">{link}</p>
  </div>
);

export const CertificationInfo = ({ title, issuer, year, bgColor }) => (
  <div className="mb-4">
    <h3 className="font-semibold text-slate-800 text-sm">{title}</h3>
    <div className="flex items-center gap-3 mt-1">
      {year && <div className="text-xs font-bold text-white px-2 py-0.5 rounded-sm" style={{ backgroundColor: bgColor }}>{year}</div>}
      <p className="text-sm text-slate-500 font-medium">{issuer}</p>
    </div>
  </div>
);

export const ContactInfo = ({ icon, iconBG, value }) => (
  <div className="flex items-center gap-3 mb-2">
    <div className="w-7 h-7 rounded-md flex items-center justify-center text-white shrink-0" style={{ backgroundColor: iconBG }}>{icon}</div>
    <p className="text-sm text-slate-600 font-medium break-words leading-tight">{value}</p>
  </div>
);

export const EducationInfo = ({ degree, institution, duration }) => (
  <div className="mb-4">
    <h3 className="font-bold text-slate-800 text-sm">{degree}</h3>
    <p className="text-sm text-slate-600 font-medium mt-0.5">{institution}</p>
    <p className="text-xs text-slate-400 font-semibold mt-1 bg-slate-100 uppercase tracking-wider px-2 py-1 max-w-max rounded-md">{duration}</p>
  </div>
);

const InfoBlock = ({ label, progress, accentColor }) => (
  <div className="mb-3">
    <p className="text-sm font-semibold text-slate-700 mb-1">{label}</p>
    {progress > 0 && <Progress progress={(progress / 100) * 5} color={accentColor} />}
  </div>
);

export const LanguageSection = ({ languages, accentColor }) => (
  <div>
    {languages.map((lang, idx) => (
      <InfoBlock key={idx} label={lang.name} progress={lang.progress} accentColor={accentColor} />
    ))}
  </div>
);

export const SkillSection = ({ skills, accentColor }) => (
  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
    {skills.map((skill, idx) => (
      <InfoBlock key={idx} label={skill.name} progress={skill.progress} accentColor={accentColor} />
    ))}
  </div>
);

export const ProjectInfo = ({ title, description, githubLink, liveDemoUrl, isPreview }) => (
  <div className="mb-5">
    <h3 className={`font-bold text-slate-800 ${isPreview ? 'text-sm' : 'text-base'}`}>{title}</h3>
    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{description}</p>
    <div className="flex items-center gap-4 mt-3">
      {githubLink && (
        <a href={githubLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors">
          <Github size={14} /><span>GitHub</span>
        </a>
      )}
      {liveDemoUrl && (
        <a href={liveDemoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors">
          <ExternalLink size={14} /><span>Live Demo</span>
        </a>
      )}
    </div>
  </div>
);

export const RatingInput = ({ value = 0, total = 5, onChange = () => { }, color = '#10b981', bgColor = '#e5e7eb' }) => {
  const displayValue = Math.round((value / 100) * total);
  return (
    <div className="flex items-center gap-1">
      {[...Array(total)].map((_, idx) => (
        <div
          key={idx}
          onClick={() => onChange(Math.round(((idx + 1) / total) * 100))}
          className="w-4 h-4 rounded-full cursor-pointer transition-colors"
          style={{ backgroundColor: idx < displayValue ? color : bgColor }}
        />
      ))}
    </div>
  );
};

export const WorkExperience = ({ company, role, duration, durationColor, description }) => (
  <div className="mb-6">
    <div className="flex justify-between items-start mb-2">
      <div>
        <h3 className="font-bold text-slate-800 text-sm">{company}</h3>
        <p className="text-sm font-medium text-slate-600 mt-0.5">{role}</p>
      </div>
      <p className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md mb-1" style={{ color: durationColor, backgroundColor: `${durationColor}15` }}>{duration}</p>
    </div>
    <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
  </div>
);