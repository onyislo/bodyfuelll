import { useState } from 'react';
import { useGym } from '../context/GymContext';
import { Users, DollarSign, Dumbbell } from 'lucide-react';

const AdminDashboard = () => {
    const { prices, trainers, inquiries, addPrice, addTrainer } = useGym();
    const [activeTab, setActiveTab] = useState('inquiries');

    // Forms State
    const [newPrice, setNewPrice] = useState({ title: '', price: '', features: '' });
    const [newTrainer, setNewTrainer] = useState({ name: '', specialty: '', image: '' });

    const handleAddPrice = (e) => {
        e.preventDefault();
        addPrice({
            title: newPrice.title,
            price: Number(newPrice.price),
            features: newPrice.features.split(',').map(f => f.trim())
        });
        setNewPrice({ title: '', price: '', features: '' });
        alert('Price Plan Added');
    };

    const handleAddTrainer = (e) => {
        e.preventDefault();
        addTrainer(newTrainer);
        setNewTrainer({ name: '', specialty: '', image: '' });
        alert('Trainer Added');
    };

    return (
        <div className="pt-24 min-h-screen bg-gym-black pb-20">
            <div className="gym-container">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-display font-black text-white uppercase italic">Dashboard</h1>
                    <div className="text-gray-400">Welcome, Admin</div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-gym-dark p-6 border-l-4 border-gym-red">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-400 uppercase text-xs font-bold">Total Inquiries</p>
                                <p className="text-3xl font-bold text-white">{inquiries.length}</p>
                            </div>
                            <Users size={32} className="text-gym-red" />
                        </div>
                    </div>
                    <div className="bg-gym-dark p-6 border-l-4 border-blue-500">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-400 uppercase text-xs font-bold">Active Plans</p>
                                <p className="text-3xl font-bold text-white">{prices.length}</p>
                            </div>
                            <DollarSign size={32} className="text-blue-500" />
                        </div>
                    </div>
                    <div className="bg-gym-dark p-6 border-l-4 border-green-500">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-400 uppercase text-xs font-bold">Trainers</p>
                                <p className="text-3xl font-bold text-white">{trainers.length}</p>
                            </div>
                            <Dumbbell size={32} className="text-green-500" />
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-4 border-b border-gray-800 mb-8">
                    {['inquiries', 'add-price', 'add-trainer'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 px-4 font-bold uppercase tracking-wider text-sm ${activeTab === tab ? 'text-gym-red border-b-2 border-gym-red' : 'text-gray-500 hover:text-white'}`}
                        >
                            {tab.replace('-', ' ')}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="bg-gym-dark p-8 border border-white/5 rounded-lg">
                    {activeTab === 'inquiries' && (
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6 uppercase">Recent Inquiries</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="text-xs uppercase text-gray-500 bg-black/50">
                                        <tr>
                                            <th className="p-4">Date</th>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Email</th>
                                            <th className="p-4">Plan</th>
                                            <th className="p-4">Phone</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-300">
                                        {inquiries.map(inq => (
                                            <tr key={inq.id} className="border-b border-gray-800 hover:bg-white/5">
                                                <td className="p-4">{inq.date}</td>
                                                <td className="p-4 font-bold text-white">{inq.name}</td>
                                                <td className="p-4">{inq.email}</td>
                                                <td className="p-4"><span className="bg-gym-red/20 text-gym-red px-2 py-1 text-xs rounded uppercase">{inq.plan}</span></td>
                                                <td className="p-4">{inq.phone || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'add-price' && (
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6 uppercase">Add New Price Plan</h2>
                            <form onSubmit={handleAddPrice} className="max-w-xl space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="label">Plan Title</label>
                                        <input className="input-dark" value={newPrice.title} onChange={e => setNewPrice({ ...newPrice, title: e.target.value })} required />
                                    </div>
                                    <div>
                                        <label className="label">Price (KSH)</label>
                                        <input type="number" className="input-dark" value={newPrice.price} onChange={e => setNewPrice({ ...newPrice, price: e.target.value })} required />
                                    </div>
                                </div>
                                <div>
                                    <label className="label">Features (comma separated)</label>
                                    <textarea className="input-dark" value={newPrice.features} onChange={e => setNewPrice({ ...newPrice, features: e.target.value })} placeholder="Gym Access, Sauna, etc." required></textarea>
                                </div>
                                <button type="submit" className="btn-primary w-full">Add Plan</button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'add-trainer' && (
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6 uppercase">Add New Trainer</h2>
                            <form onSubmit={handleAddTrainer} className="max-w-xl space-y-4">
                                <div>
                                    <label className="label">Trainer Name</label>
                                    <input className="input-dark" value={newTrainer.name} onChange={e => setNewTrainer({ ...newTrainer, name: e.target.value })} required />
                                </div>
                                <div>
                                    <label className="label">Specialty</label>
                                    <input className="input-dark" value={newTrainer.specialty} onChange={e => setNewTrainer({ ...newTrainer, specialty: e.target.value })} placeholder="Boxing, Body Building" required />
                                </div>
                                <div>
                                    <label className="label">Image URL</label>
                                    <input className="input-dark" value={newTrainer.image} onChange={e => setNewTrainer({ ...newTrainer, image: e.target.value })} placeholder="https://..." required />
                                </div>
                                <button type="submit" className="btn-primary w-full">Add Trainer</button>
                            </form>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .label { display: block; color: #9ca3af; margin-bottom: 0.5rem; text-transform: uppercase; font-size: 0.75rem; font-weight: 700; }
                .input-dark { width: 100%; background: #000; border: 1px solid #374151; padding: 0.75rem; color: white; }
                .input-dark:focus { border-color: #E50914; outline: none; }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
