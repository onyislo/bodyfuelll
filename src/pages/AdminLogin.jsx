import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (email === 'admin@gmail.com' && password === '12345678') {
            localStorage.setItem('isAdmin', 'true');
            navigate('/admin-dashboard');
        } else {
            setError('Invalid Credentials');
        }
    };

    return (
        <div className="min-h-screen bg-gym-black flex items-center justify-center">
            <div className="bg-gym-dark border border-gym-red/30 p-8 rounded-lg max-w-sm w-full shadow-2xl">
                <h2 className="text-3xl font-display font-black uppercase text-center text-white mb-6">Admin <span className="text-gym-red">Portal</span></h2>

                {error && <div className="bg-red-500/20 border border-red-500 text-red-100 text-center p-2 mb-4 text-sm">{error}</div>}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="text-gray-400 text-sm uppercase font-bold">Email</label>
                        <input
                            type="email"
                            className="w-full bg-black border border-gray-700 p-3 text-white focus:border-gym-red focus:outline-none mt-1"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-gray-400 text-sm uppercase font-bold">Password</label>
                        <input
                            type="password"
                            className="w-full bg-black border border-gray-700 p-3 text-white focus:border-gym-red focus:outline-none mt-1"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="w-full bg-gym-red text-white font-bold uppercase py-3 hover:bg-red-700 transition-colors">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
