import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../constants.js'
import { toast } from 'react-toastify';


const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post(`${BASE_URL}/user/login`, { email, password },{withCredentials:true, timeout:20000});
            if (!res.data?.user) {
                setError(res.data?.message || 'Please verify your email before signing in.')
                return
            }
            if(res.status === 200) {
                toast.success('Signed in')
                navigate('/dashboard');
            }
        } catch (err) {
            setError(!err.response ? 'The account service is unavailable. Try again or use the local list.' : err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    

    return (
        <div className="flex-1 max-w-lg bg-white p-10 rounded-lg shadow-lg items-center justify-center min-h-[70vh] border border-[#E5E7EB]">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#111827] mb-2">Welcome back</h2>
                <p className="text-[#6B7280] text-base">Login to access your TaskManager account</p>
            </div>

            <form className="flex flex-col gap-5" onSubmit={handleLogin}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-[#111827]">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="p-3 border border-[#E5E7EB] rounded-lg text-base focus:outline-none focus:border-[#2563EB]"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="text-sm font-medium text-[#111827]">Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            className="p-3 pr-10 border border-[#E5E7EB] rounded-lg text-base focus:outline-none focus:border-[#2563EB] w-full"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute top-1/2 right-3 transform -translate-y-1/2 text-xl cursor-pointer"
                        >
                            {showPassword ? "🙈" : "👁️"}
                        </button>
                    </div>
                </div>

                {error && <div role="alert" className="text-red-700 text-sm text-center font-medium">
                    {error} <button type="button" className="underline" onClick={() => navigate('/')}>Return to local list</button>
                </div>}

                <button
                    type="submit"
                    className="bg-[#2563EB] text-white font-semibold py-4 rounded-lg mt-2 hover:bg-[#1D4ED8] transition-colors disabled:opacity-50 cursor-pointer"
                    disabled={loading}
                >
                    {loading ? 'Logging in...' : 'Log In'}
                </button>

                <p className="text-center text-sm text-[#6B7280] mt-5">
                    Don't have an account?{' '}
                    <span
                        className="text-[#2563EB] font-medium cursor-pointer hover:underline"
                        onClick={() => navigate('/auth?form=register')}
                    >
                        Register
                    </span>
                </p>
            </form>
            
        </div>
    );
};

export default Login;
