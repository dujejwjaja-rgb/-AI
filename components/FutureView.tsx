import React from 'react';
import { Clock, RefreshCw, Calendar } from 'lucide-react';

export const FutureView: React.FC = () => {
    return (
        <div className="h-full flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                 <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-yellow-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
                 <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-green-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="text-center max-w-3xl relative z-10 bg-slate-900/40 backdrop-blur-2xl p-12 rounded-[3rem] border border-slate-700/50 shadow-2xl ring-1 ring-white/10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 mb-8">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">وادەی نوێبوونەوەی ساڵانە</span>
                </div>

                <div className="mb-10 relative">
                    <div className="absolute -inset-6 bg-gradient-to-r from-yellow-400/20 via-green-500/20 to-blue-500/20 blur-3xl rounded-full"></div>
                    <h2 className="relative text-6xl md:text-8xl font-black text-white tracking-tighter font-mono">
                        21/11
                        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-slate-200 to-slate-600 mt-2">2025</span>
                    </h2>
                    
                    <div className="mt-8 flex flex-col items-center gap-2">
                        <div className="text-2xl font-bold text-green-400 flex items-center gap-2">
                            <Clock className="w-6 h-6" />
                            04:00 بەرەبەیان
                        </div>
                        <div className="px-4 py-1 bg-slate-800 rounded-full text-slate-300 font-medium">
                            ڕۆژی هەینی
                        </div>
                    </div>
                </div>
                
                <p className="text-xl text-slate-300 mb-10 font-light leading-relaxed max-w-xl mx-auto">
                    ئەمە کاتی دیاریکراوی نوێبوونەوەی <span className="text-yellow-400 font-bold">KurdiGen</span>ـە.
                    لە ساڵی ٢٠٢٥ تا ٢٠٣٠، هەموو ساڵێک لەم ساتەدا سیستمەکە یەکسەر و ڕاستەوخۆ نوێ دەبێتەوە.
                </p>

                <div className="grid grid-cols-3 gap-4 text-center border-t border-slate-800 pt-8">
                    <div>
                        <div className="text-2xl font-bold text-white">2025</div>
                        <div className="text-xs text-slate-500 mt-1">دەستپێک</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-yellow-400 flex justify-center"><RefreshCw className="animate-spin-slow w-8 h-8" /></div>
                        <div className="text-xs text-slate-500 mt-1">Auto Update</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-white">2030</div>
                        <div className="text-xs text-slate-500 mt-1">کۆتایی</div>
                    </div>
                </div>
            </div>
        </div>
    );
};