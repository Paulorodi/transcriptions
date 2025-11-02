import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SplashScreen } from './components/SplashScreen';

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [startTour, setStartTour] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); 

        return () => clearTimeout(timer);
    }, []);

    const handleStartTour = () => {
        setStartTour(true);
        setTimeout(() => setStartTour(false), 100);
    };

    if (isLoading) {
        return <SplashScreen />;
    }

    return (
        <div className="flex flex-col min-h-screen font-sans">
            <Header onStartTour={handleStartTour}/>
            <main className="flex-grow container mx-auto px-4 lg:px-6 py-6">
                <Dashboard startTour={startTour} />
            </main>
            <Footer />
        </div>
    );
};

export default App;