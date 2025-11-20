import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { AboutView } from './components/AboutView';
import { FutureView } from './components/FutureView';
import { AppView } from './types';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<AppView>(AppView.CHAT);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const renderView = () => {
        switch (currentView) {
            case AppView.CHAT:
                return <ChatView />;
            case AppView.ABOUT:
                return <AboutView />;
            case AppView.FUTURE:
                return <FutureView />;
            default:
                return <ChatView />;
        }
    };

    return (
        <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden selection:bg-yellow-500/30 selection:text-yellow-200">
            {/* Mobile Menu Button */}
            <button 
                className="md:hidden fixed top-4 right-4 z-50 bg-slate-900 p-2 rounded-lg border border-slate-700 shadow-lg"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>

            {/* Sidebar */}
            <Sidebar 
                currentView={currentView} 
                onViewChange={setCurrentView}
                isMobileMenuOpen={isMobileMenuOpen}
                toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            {/* Main Content */}
            <main className="flex-1 relative flex flex-col w-full h-full overflow-hidden bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center">
                <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"></div>
                
                <div className="relative z-10 w-full h-full flex flex-col">
                     {/* Header for mobile styling consistency */}
                    <header className="md:hidden h-16 flex items-center justify-center border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md">
                         <span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-l from-yellow-400 to-green-500">KurdiGen</span>
                    </header>

                    <div className="flex-1 overflow-hidden">
                        {renderView()}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;