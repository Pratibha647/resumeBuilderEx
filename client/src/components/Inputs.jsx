import React, { useRef, useState, useEffect } from 'react'
import { Camera, Check, Edit, EyeOff, Eye, Trash2 } from 'lucide-react';

export const Input = ({ value, onChange, label, placeholder, type = 'text', required = false }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="mb-4 group">
      {label && <label className="block text-sm font-semibold text-slate-700 mb-1.5 focus-within:text-emerald-600 transition-colors">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>}
      <div className={`relative flex items-center bg-white border rounded-md transition-all duration-200 ${isFocused ? 'border-emerald-500 ring-1 ring-emerald-500 shadow-sm shadow-emerald-500/10' : 'border-gray-200 hover:border-gray-300'}`}>
        <input type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-slate-800 placeholder-slate-400 font-medium px-3 py-2 text-sm"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)} />

        {type === 'password' && (
          <button type='button' onClick={() => setShowPassword(!showPassword)}
            className="text-slate-400 hover:text-emerald-600 transition-colors p-2 rounded-lg">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  )
}

export const ProfilePhotoSelector = ({ image, setImage, preview, setPreview }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(preview || null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (preview) setPreviewUrl(preview);
  }, [preview]);

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setPreview?.(url);
    }
  };

  const handleRemove = () => {
    setImage(null);
    setPreviewUrl(null);
    setPreview?.(null);
  };

  const chooseFile = () => inputRef.current.click();

  return (
    <div className="flex mb-6">
      <input type="file" accept="image/*" ref={inputRef} onChange={handleImageChange} className="hidden" />
      {!previewUrl ? (
        <div
          className={`relative w-24 h-24 flex flex-col items-center justify-center bg-transparent border rounded-full cursor-pointer transition-all duration-200 text-slate-500 ${hovered ? 'border-emerald-500 text-emerald-500 bg-emerald-50' : 'border-gray-300'}`}
          onClick={chooseFile}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <Camera size={24} className="mb-1" />
          <span className="text-[10px] font-medium text-center px-2">upload user image</span>
        </div>
      ) : (
        <div
          className="relative group w-24 h-24"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className={`w-full h-full rounded-full overflow-hidden border transition-all duration-300 ${hovered ? 'border-emerald-500' : 'border-gray-200'}`} onClick={chooseFile}>
            <img src={previewUrl} alt="profile" className="w-full h-full object-cover cursor-pointer" />
          </div>
          <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
            <button type="button" className="text-white hover:text-blue-200 transition-colors" onClick={chooseFile}>
              <Edit size={16} />
            </button>
            <button type="button" className="text-white hover:text-red-300 transition-colors" onClick={handleRemove}>
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const TitleInput = ({ title, setTitle }) => {
  const [editing, setEditing] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {editing ? (
        <>
          <input
            type="text"
            placeholder="Resume title"
            className={`text-lg font-bold bg-transparent outline-none text-slate-800 border-b-2 pb-1 transition-all duration-200 ${focused ? 'border-emerald-500' : 'border-gray-300'}`}
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoFocus
          />
          <button className="p-1.5 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white transition-colors" onClick={() => setEditing(false)}>
            <Check className="w-4 h-4" />
          </button>
        </>
      ) : (
        <>
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
          <button className="p-1.5 rounded-md hover:bg-gray-100 text-slate-400 hover:text-emerald-600 transition-colors" onClick={() => setEditing(true)}>
            <Edit className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
};