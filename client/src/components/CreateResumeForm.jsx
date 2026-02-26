import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../utils/axiosInstance'
import API_PATHS from '../utils/apiPaths';

const CreateResumeForm = ({ onSuccess }) => {
  const [title, setTitle] = useState("")
  const [error, setError] = useState(null)
  const navigate = useNavigate();

  const handleCreateResume = async (e) => {
    e.preventDefault();

    if (!title) {
      setError("Please Enter resume title")
      return
    }
    setError("")
    try {
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, { title })
      if (response.data?._id) {
        if (onSuccess) onSuccess();
        navigate(`/resume/${response.data?._id}`)
      }
    }
    catch (err) {
      if (err.response && err.response.data.message) {
        setError(err.response.data.message)
      } else {
        setError('Something went wrong, Please try again.')
      }
    }
  }

  return (
    <div className='w-full'>
      <form onSubmit={handleCreateResume} className="flex flex-col gap-4">
        <input
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          placeholder='My Resume'
          type='text'
          className="w-full px-4 py-3 bg-white border border-emerald-500 rounded-md outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
        />

        {error && <p className='text-red-500 text-sm'> {error} </p>}

        <button type='submit' className='w-full py-3 bg-[#1bb255] hover:bg-[#159a47] text-white font-medium rounded-md transition-all'>
          Create Resume
        </button>
      </form>
    </div>
  )
}

export default CreateResumeForm
