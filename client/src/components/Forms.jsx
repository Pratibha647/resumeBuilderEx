"use client";

import { Input, ProfilePhotoSelector } from "./Inputs";
import { RatingInput } from "./ResumeSection";
import { Plus, Trash2 } from "lucide-react";

const trashButtonClasses = "p-2 text-rose-500 hover:bg-rose-50 rounded-md transition-colors";
const addButtonClasses = "flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md border border-dashed border-gray-300 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 text-slate-600 transition-colors mt-4 w-full justify-center";
const sectionContainerClasses = "";
const headingClasses = "text-sm font-bold text-slate-800 mb-6";
const itemClasses = "relative bg-white border border-gray-100 p-4 rounded-lg shadow-sm mb-4";


export const AdditionalInfoForm = ({ languages, interests, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Additional Information</h2>

      <div className="mb-8">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Languages</h3>
        <div className="space-y-4">
          {languages?.map((lang, index) => (
            <div key={index} className={itemClasses}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <Input
                  label="Language"
                  placeholder="e.g. English"
                  value={lang.name || ""}
                  onChange={({ target }) => updateArrayItem("languages", index, "name", target.value)}
                />
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Proficiency</label>
                  <RatingInput
                    value={lang.progress || 0}
                    total={5}
                    color="#10b981"
                    bgColor="#e2e8f0"
                    onChange={(value) => updateArrayItem("languages", index, "progress", value)}
                  />
                </div>
              </div>
              {languages.length > 1 && (
                <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-sm border border-gray-100">
                  <button type="button" className={trashButtonClasses} onClick={() => removeArrayItem("languages", index)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
          ))}

          <button type="button" className={addButtonClasses} onClick={() => addArrayItem("languages", { name: "", progress: 0 })}>
            <Plus size={16} /> Add Language
          </button>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Interests</h3>
        <div className="space-y-3">
          {interests?.map((interest, index) => (
            <div key={index} className="relative flex items-center gap-2">
              <div className="flex-1">
                <Input
                  placeholder="e.g. Reading, Photography"
                  value={interest || ""}
                  onChange={({ target }) => updateArrayItem("interests", index, null, target.value)}
                />
              </div>
              {interests.length > 1 && (
                <button type="button" className="p-2 text-rose-500 hover:bg-rose-50 rounded-md transition-colors self-start mt-1" onClick={() => removeArrayItem("interests", index)}>
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}

          <button type="button" className={addButtonClasses} onClick={() => addArrayItem("interests", "")}>
            <Plus size={16} /> Add Interest
          </button>
        </div>
      </div>
    </div>
  );
};


export const CertificationInfoForm = ({ certifications, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Certifications</h2>
      <div className="space-y-4">
        {certifications.map((cert, index) => (
          <div key={index} className={itemClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Certificate Title"
                placeholder="Full Stack Web Developer"
                value={cert.title || ""}
                onChange={({ target }) => updateArrayItem(index, "title", target.value)}
              />
              <Input
                label="Issuer"
                placeholder="Coursera / Google / etc."
                value={cert.issuer || ""}
                onChange={({ target }) => updateArrayItem(index, "issuer", target.value)}
              />
              <Input
                label="Year"
                placeholder="2024"
                value={cert.year || ""}
                onChange={({ target }) => updateArrayItem(index, "year", target.value)}
              />
            </div>

            {certifications.length > 1 && (
              <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-sm border border-gray-100">
                <button type="button" className={trashButtonClasses} onClick={() => removeArrayItem(index)}>
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}

        <button type="button" className={addButtonClasses} onClick={() => addArrayItem({ title: "", issuer: "", year: "" })}>
          <Plus size={16} /> Add Certification
        </button>
      </div>
    </div>
  );
};


export const ContactInfoForm = ({ contactInfo, updateSection }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Contact Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
        <div className="md:col-span-2">
          <Input
            label="Location"
            placeholder="City, Country"
            value={contactInfo.location || ""}
            onChange={({ target }) => updateSection("location", target.value)}
          />
        </div>

        <Input
          label="Email Address"
          placeholder="john@example.com"
          type="email"
          value={contactInfo.email || ""}
          onChange={({ target }) => updateSection("email", target.value)}
        />

        <Input
          label="Phone Number"
          placeholder="1234567890"
          value={contactInfo.phone || ""}
          onChange={({ target }) => updateSection("phone", target.value)}
        />

        <Input
          label="LinkedIn Profile"
          placeholder="linkedin.com/in/username"
          value={contactInfo.linkedin || ""}
          onChange={({ target }) => updateSection("linkedin", target.value)}
        />

        <Input
          label="GitHub"
          placeholder="github.com/username"
          value={contactInfo.github || ""}
          onChange={({ target }) => updateSection("github", target.value)}
        />

        <div className="md:col-span-2">
          <Input
            label="Personal Website"
            placeholder="yourwebsite.com"
            value={contactInfo.website || ""}
            onChange={({ target }) => updateSection("website", target.value)}
          />
        </div>
      </div>
    </div>
  );
};


export const EducationDetailsForm = ({ educationInfo, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Education Background</h2>
      <div className="space-y-4">
        {educationInfo.map((education, index) => (
          <div key={index} className={itemClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Degree / Major"
                placeholder="BTech in Computer Science"
                value={education.degree || ""}
                onChange={({ target }) => updateArrayItem(index, "degree", target.value)}
              />
              <Input
                label="Institution"
                placeholder="XYZ University"
                value={education.institution || ""}
                onChange={({ target }) => updateArrayItem(index, "institution", target.value)}
              />
              <Input
                label="Start Date"
                type="month"
                value={education.startDate || ""}
                onChange={({ target }) => updateArrayItem(index, "startDate", target.value)}
              />
              <Input
                label="End Date"
                type="month"
                value={education.endDate || ""}
                onChange={({ target }) => updateArrayItem(index, "endDate", target.value)}
              />
            </div>
            {educationInfo.length > 1 && (
              <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-sm border border-gray-100">
                <button type="button" className={trashButtonClasses} onClick={() => removeArrayItem(index)}>
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}

        <button type="button" className={addButtonClasses} onClick={() => addArrayItem({ degree: "", institution: "", startDate: "", endDate: "" })}>
          <Plus size={16} /> Add Education
        </button>
      </div>
    </div>
  );
};


export const ProfileInfoForm = ({ profileData, updateSection, setImageSrc }) => {
  return (
    <div className={sectionContainerClasses}>
      <div className="mb-4">
        <h2 className="text-sm font-bold text-slate-800 mb-1">Personal Information</h2>
        <p className="text-xs text-slate-500">Get Started with the personal information</p>
      </div>

      <ProfilePhotoSelector
        image={profileData.image}
        setImage={(file) => updateSection("imageFile", file)}
        preview={profileData.imageBase64 || ""}
        setPreview={(url) => { if (setImageSrc) setImageSrc(url) }}
      />

      <div className="space-y-4 shadow-none">
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          value={profileData.fullName || ""}
          onChange={({ target }) => updateSection("fullName", target.value)}
          required
        />

        <Input
          label="Email Address"
          placeholder="Enter your email address"
          value={profileData.email || ""}
          onChange={({ target }) => updateSection("email", target.value)}
          required
        />

        <Input
          label="Phone Number"
          placeholder="Enter your phone number"
          value={profileData.phone || ""}
          onChange={({ target }) => updateSection("phone", target.value)}
        />

        <Input
          label="Location"
          placeholder="Enter your location"
          value={profileData.location || ""}
          onChange={({ target }) => updateSection("location", target.value)}
        />

        <Input
          label="Profession"
          placeholder="Enter your profession"
          value={profileData.designation || ""}
          onChange={({ target }) => updateSection("designation", target.value)}
        />

        <Input
          label="LinkedIn Profile"
          placeholder="Enter your linkedin profile"
          value={profileData.linkedin || ""}
          onChange={({ target }) => updateSection("linkedin", target.value)}
        />

        <Input
          label="Personal Website"
          placeholder="Enter your personal website"
          value={profileData.website || ""}
          onChange={({ target }) => updateSection("website", target.value)}
        />

        <div className="md:col-span-2 pt-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5 focus-within:text-emerald-600 transition-colors">Summary</label>
          <textarea
            className="w-full bg-transparent outline-none text-slate-800 placeholder-slate-400 font-medium px-3 py-2 text-sm bg-white border border-gray-200 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200 resize-none"
            rows={4}
            placeholder="Short introduction about yourself"
            value={profileData.summary || ""}
            onChange={({ target }) => updateSection("summary", target.value)}
          />
        </div>
      </div>
    </div>
  );
};


export const ProjectDetailForm = ({ projectInfo, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Projects</h2>
      <div className="space-y-4">
        {projectInfo.map((project, index) => (
          <div key={index} className={itemClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Project Title"
                  placeholder="Portfolio Website"
                  value={project.title || ""}
                  onChange={({ target }) => updateArrayItem(index, "title", target.value)}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 focus-within:text-emerald-600 transition-colors">Description</label>
                <textarea
                  placeholder="Short description about the project"
                  className="w-full bg-white outline-none text-slate-800 placeholder-slate-400 font-medium px-3 py-2 text-sm border border-gray-200 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200 resize-none"
                  rows={3}
                  value={project.description || ""}
                  onChange={({ target }) => updateArrayItem(index, "description", target.value)}
                />
              </div>

              <Input
                label="GitHub Link"
                placeholder="github.com/username/project"
                value={project.github || ""}
                onChange={({ target }) => updateArrayItem(index, "github", target.value)}
              />

              <Input
                label="Live Demo URL"
                placeholder="yourproject.live"
                value={project.liveDemo || ""}
                onChange={({ target }) => updateArrayItem(index, "liveDemo", target.value)}
              />
            </div>

            {projectInfo.length > 1 && (
              <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-sm border border-gray-100">
                <button type="button" className={trashButtonClasses} onClick={() => removeArrayItem(index)}>
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}

        <button type="button" className={addButtonClasses} onClick={() => addArrayItem({ title: "", description: "", github: "", liveDemo: "" })}>
          <Plus size={16} /> Add Project
        </button>
      </div>
    </div>
  );
};


export const SkillsInfoForm = ({ skillsInfo, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Skills</h2>
      <div className="space-y-4">
        {skillsInfo.map((skill, index) => (
          <div key={index} className={itemClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Skill Name"
                placeholder="JavaScript"
                value={skill.name || ""}
                onChange={({ target }) => updateArrayItem(index, "name", target.value)}
              />

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Proficiency ({skill.progress ? Math.round(skill.progress / 20) : 0}/5)
                </label>
                <div className="mt-3">
                  <RatingInput
                    value={skill.progress || 0}
                    total={5}
                    color="#10b981"
                    bgColor="#e2e8f0"
                    onChange={(newValue) => updateArrayItem(index, "progress", newValue)}
                  />
                </div>
              </div>
            </div>

            {skillsInfo.length > 1 && (
              <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-sm border border-gray-100">
                <button type="button" className={trashButtonClasses} onClick={() => removeArrayItem(index)}>
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}

        <button type="button" className={addButtonClasses} onClick={() => addArrayItem({ name: "", progress: 0 })}>
          <Plus size={16} /> Add Skill
        </button>
      </div>
    </div>
  );
};


export const WorkExperienceForm = ({ workExperience, updateArrayItem, addArrayItem, removeArrayItem }) => {
  return (
    <div className={sectionContainerClasses}>
      <h2 className={headingClasses}>Work Experience</h2>
      <div className="space-y-4">
        {workExperience.map((experience, index) => (
          <div key={index} className={itemClasses}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Company"
                placeholder="ABC Corp"
                value={experience.company || ""}
                onChange={({ target }) => updateArrayItem(index, "company", target.value)}
              />

              <Input
                label="Role"
                placeholder="Frontend Developer"
                value={experience.role || ""}
                onChange={({ target }) => updateArrayItem(index, "role", target.value)}
              />

              <Input
                label="Start Date"
                type="month"
                value={experience.startDate || ""}
                onChange={({ target }) => updateArrayItem(index, "startDate", target.value)}
              />

              <Input
                label="End Date"
                type="month"
                value={experience.endDate || ""}
                onChange={({ target }) => updateArrayItem(index, "endDate", target.value)}
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-700 mb-1.5 focus-within:text-emerald-600 transition-colors">Description</label>
              <textarea
                placeholder="What did you do in this role?"
                className="w-full bg-white outline-none text-slate-800 placeholder-slate-400 font-medium px-3 py-2 text-sm border border-gray-200 rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200 resize-none"
                rows={4}
                value={experience.description || ""}
                onChange={({ target }) => updateArrayItem(index, "description", target.value)}
              />
            </div>

            {workExperience.length > 1 && (
              <div className="absolute -top-3 -right-3 bg-white rounded-full shadow-sm border border-gray-100">
                <button type="button" className={trashButtonClasses} onClick={() => removeArrayItem(index)}>
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}

        <button type="button" className={addButtonClasses} onClick={() => addArrayItem({ company: "", role: "", startDate: "", endDate: "", description: "" })}>
          <Plus size={16} /> Add Work Experience
        </button>
      </div>
    </div>
  );
};