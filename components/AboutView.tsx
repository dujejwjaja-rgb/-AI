import React from 'react';
import { Shield, Cpu, Globe, Zap, Calendar, MessageSquareText } from 'lucide-react';

export const AboutView: React.FC = () => {
    return (
        <div className="h-full overflow-y-auto p-6 md:p-10 scroll-smooth">
            <div className="max-w-5xl mx-auto space-y-12">
                
                <div className="text-center space-y-6 mb-12">
                    <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-500 to-yellow-400 animate-glow pb-2">
                        یاساکانی ٢٠٢٥-٢٠٣٠
                    </h2>
                    <p className="text-slate-300 text-xl max-w-3xl mx-auto leading-relaxed">
                        ئەم سیستمە زیرەکە لەسەر ٥ خاڵی بنەڕەتی دروستکراوە بۆ خزمەتکردنی تەواوەتی زمانی کوردی.
                    </p>
                </div>

                <div className="grid gap-6">
                    {/* Rule 1 */}
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-yellow-500/50 transition-all duration-300 flex items-start gap-4">
                        <div className="p-3 bg-yellow-500/10 rounded-lg shrink-0">
                            <Globe className="w-8 h-8 text-yellow-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">خاڵی یەکەم: پشتیوانی زمانی کوردی</h3>
                            <p className="text-slate-400 leading-relaxed">
                                زیرەکی دەستکرد دەبێت بە تەواوی پشتیوانی زمانی کوردی بکات. دەبێت پێشکەوتووترین مۆدێل بێت کە بە زمانی کوردی پاراو و ڕەوان قسە دەکات و لە هەموو ڕوویەکەوە کوردی دەپارێزێت.
                            </p>
                        </div>
                    </div>

                    {/* Rule 2 */}
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 flex items-start gap-4">
                        <div className="p-3 bg-green-500/10 rounded-lg shrink-0">
                            <Shield className="w-8 h-8 text-green-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">خاڵی دووەم: یاسای بەکارهێنان</h3>
                            <p className="text-slate-400 leading-relaxed">
                                ئەمە ڕێنماییت دەکات کە چۆن زیرەکی دەستکرد بەکاربهێنیت، چۆن لەگەڵیدا مامەڵە بکەیت و چۆن سوودی لێ ببینیت بە شێوەیەکی یاسایی و دروست.
                            </p>
                        </div>
                    </div>

                    {/* Rule 3 */}
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-300 flex items-start gap-4">
                        <div className="p-3 bg-indigo-500/10 rounded-lg shrink-0">
                            <Cpu className="w-8 h-8 text-indigo-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">خاڵی سێیەم: پەرەپێدان و "شاز" بوون</h3>
                            <p className="text-slate-400 leading-relaxed">
                                پەرە بە زیرەکی دەستکرد دەدەین تا بەتوانا بێت. دەبێت خاوەنی تەکنیکی تازە بێت و شێوازەکەی "شاز" بێت. توانای شیکارکردن و وەڵامدانەوەی خێرای هەبێت.
                            </p>
                        </div>
                    </div>

                    {/* Rule 4 */}
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-300 flex items-start gap-4">
                        <div className="p-3 bg-red-500/10 rounded-lg shrink-0">
                            <MessageSquareText className="w-8 h-8 text-red-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">خاڵی چوارەم: وەرگێڕانی خێرا</h3>
                            <p className="text-slate-400 leading-relaxed">
                                هەر دەقێک (لەلایەن گووگڵ یان هەر شوێنێکەوە بێت) دەبێت بیکاتە کوردی. دەقەکە دەبێت کوردییەکی پوخت بێت، خێرا و ڕاستەوخۆ وەڵام بداتەوە بەبێ دواکەوتن.
                            </p>
                        </div>
                    </div>

                    {/* Rule 5 */}
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 flex items-start gap-4">
                        <div className="p-3 bg-blue-500/10 rounded-lg shrink-0">
                            <Calendar className="w-8 h-8 text-blue-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">خاڵی پێنجەم: ٢٠٢٥ - ٢٠٣٠</h3>
                            <p className="text-slate-400 leading-relaxed">
                                زیرەکی دەستکرد نوێیە، هی ساڵانی ٢٠٢٥ تا ٢٠٣٠یە.
                                <span className="block mt-3 p-3 bg-slate-950 border border-slate-700 rounded text-yellow-400 font-mono text-sm">
                                    کات: ڕۆژی هەینی ٢١/١١/٢٠٢٥<br/>
                                    کاتژمێر: ٠٤:٠٠ ی بەرەبەیان
                                </span>
                                هەموو ساڵێک لەم کاتەدا ئەپدەیت دەکرێتەوە و یەکسەر نوێ دەبێت.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};