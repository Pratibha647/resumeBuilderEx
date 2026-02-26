import React, { useState, useContext } from 'react'
import axiosInstance from '../utils/axiosInstance';
import { validateEmail } from '../utils/helper';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import API_PATHS from '../utils/apiPaths';

export default function Login({ setCurrentPage }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validateEmail(email)) {
            setError("Please Enter a valid Email");
            return;
        }
        if (!password) {
            setError("Please Enter Password");
            return;
        }
        setError(" ")

        try {
            const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });
            const { token } = response.data;
            if (token) {
                localStorage.setItem('token', token);
                updateUser(response.data);
                navigate('/dashboard')
            }
        }
        catch (error) {
            setError(error.response?.data?.message || "Something went wrong , Please try again.")
        }
    }

    return (
        <div className="w-full">
            <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-800 mb-1">Welcome Back</h3>
                <p className="text-sm text-slate-500">
                    Sign in to continue building amazing resumes
                </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
                <div className="group">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5 focus-within:text-emerald-600 transition-colors">Email</label>
                    <input value={email} onChange={({ target }) => setEmail(target.value)}
                        placeholder="example@email.com"
                        type="email"
                        className="w-full bg-white border border-gray-200 outline-none text-slate-800 placeholder-slate-400 font-medium px-3 py-2 text-sm rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200" />
                </div>

                <div className="group">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5 focus-within:text-emerald-600 transition-colors">Password</label>
                    <input value={password} onChange={({ target }) => setPassword(target.value)}
                        placeholder="Min 8 Characters"
                        type="password"
                        className="w-full bg-white border border-gray-200 outline-none text-slate-800 placeholder-slate-400 font-medium px-3 py-2 text-sm rounded-md focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200" />
                </div>

                {error && <div className="text-rose-500 text-xs font-semibold mt-1"> {error} </div>}

                <button type='submit' className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-md transition-colors shadow-sm shadow-emerald-500/20 mt-2">
                    Sign in
                </button>

                <p className="text-sm text-slate-500 text-center mt-6">
                    Don't have an Account? {' '}
                    <button type='button'
                        onClick={() => setCurrentPage('signup')}
                        className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                        Sign Up
                    </button>
                </p>
            </form>
        </div>
    )
}
