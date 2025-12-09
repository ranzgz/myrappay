import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import PaymentDashboard from './components/PaymentDashboard';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-cyan-500 selection:text-black">
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="animate-[fadeIn_1s_ease-out]">
            <PaymentDashboard />
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); filter: blur(10px); }
            to { opacity: 1; transform: scale(1); filter: blur(0); }
        }
      `}</style>
    </div>
  );
};

export default App;