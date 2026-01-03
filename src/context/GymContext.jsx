import { createContext, useContext, useState } from 'react';

const GymContext = createContext();

export const useGym = () => useContext(GymContext);

export const GymProvider = ({ children }) => {
    const [prices, setPrices] = useState([
        { id: 1, title: 'Daily Pass', price: 200, features: ['Gym Access', 'Locker'] },
        { id: 2, title: 'Monthly', price: 3000, features: ['Gym Access', 'Trainer Support', 'Locker', 'Showers'] },
        { id: 3, title: 'Quarterly', price: 8000, features: ['All Monthly Perks', 'Diet Plan', 'Sauna'] },
    ]);

    const [trainers, setTrainers] = useState([
        { id: 1, name: 'Mike Tyson', specialty: 'Boxing', image: 'https://images.unsplash.com/photo-1622599541577-c938d21da210?q=80&w=2670&auto=format&fit=crop' },
        { id: 2, name: 'Sarah Connor', specialty: 'Body Building', image: 'https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?q=80&w=2670&auto=format&fit=crop' },
        { id: 3, name: 'Jessica Alba', specialty: 'Zumba', image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2670&auto=format&fit=crop' },
    ]);

    const [inquiries, setInquiries] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', plan: 'Monthly', date: '2023-10-25' },
    ]);

    const addPrice = (price) => {
        setPrices([...prices, { ...price, id: Date.now() }]);
    };

    const addTrainer = (trainer) => {
        setTrainers([...trainers, { ...trainer, id: Date.now() }]);
    };

    const addInquiry = (inquiry) => {
        setInquiries([...inquiries, { ...inquiry, id: Date.now(), date: new Date().toISOString().split('T')[0] }]);
    };

    return (
        <GymContext.Provider value={{ prices, trainers, inquiries, addPrice, addTrainer, addInquiry }}>
            {children}
        </GymContext.Provider>
    );
};
