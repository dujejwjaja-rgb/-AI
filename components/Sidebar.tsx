import React from 'react';
import { AppView } from '../types';
import { MessageSquare, Info, Cpu, Zap } from 'lucide-react';

interface SidebarProps {
    currentView: AppView;
    onViewChange: (view: AppView) => void;
    isMobileMenuOpen: boolean;
    toggleMobileMenu: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isMobileMenuOpen, toggleMobileMenu }) => {
    const navItems = [
        { id: AppView.CHAT, label: 'گفتوگۆی زیرەک', icon: MessageSquare },
        { id: AppView.ABOUT, label: 'دەربارەی سیستم', icon: Info },
        { id: AppView.FUTURE, label: 'تەکنەلۆژیای ٢٠٣٠', icon: Cpu },
    ];

    return (
        <>
             {/* Mobile Overlay */}
             {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm"
                    onClick={toggleMobileMenu}
                />
            )}

            <aside className={`
                fixed md:static inset-y-0 right-0 z-30 w-64 bg-slate-900/90 backdrop-blur-xl border-l border-slate-800 transform transition-transform duration-300 ease-in-out
                ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
            `}>
                <div className="h-full flex flex-col">
                    <div className="p-6 flex items-center justify-center border-b border-slate-800/50">
                        <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-green-600 rounded-full blur opacity-75 animate-pulse"></div>
                            <div className="relative bg-slate-900 rounded-full p-3 border border-slate-700">
                                <Zap className="w-8 h-8 text-yellow-400" />
                            </div>
                        </div>
                        <h1 className="mr-3 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-yellow-400 to-green-500">
                            KurdiGen
                        </h1>
                    </div>

                    <nav className="flex-1 p-4 space-y-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    onViewChange(item.id);
                                    if (window.innerWidth < 768) toggleMobileMenu();
                                }}
                                className={`w-full flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-xl transition-all duration-200 ${
                                    currentView === item.id 
                                    ? 'bg-slate-800/80 text-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.1)] border border-slate-700' 
                                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                                }`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="font-medium">{item.label}</span>
                            </button>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-slate-800/50">
                        <div className="bg-slate-950/50 rounded-lg p-4 border border-slate-800">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs text-slate-400">دۆخی سیستم</span>
                                <span className="flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                            </div>
                            <div className="text-xs font-mono text-green-400">
                                V.2025.11.21
                            </div>
                            <div className="mt-1 text-[10px] text-slate-500">
                                نوێکراوەتەوە: ٠٤:١٠ بەرەبەیان
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};