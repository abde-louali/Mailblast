import React from 'react';
import useStore from '../store';
import { Info, LayoutTemplate } from 'lucide-react';

const StepCompose = () => {
    const { message, setMessage, recipients } = useStore();
    const sampleName = recipients[0]?.name || "John Doe";

    const renderPreview = (text) => {
        if (!text) return "No content yet...";
        return text.replaceAll("{name}", sampleName);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-2 text-center mb-10">
                <h2 className="text-4xl font-display">Compose</h2>
                <p className="text-white/40 text-sm">Craft your personalized message</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between items-end mb-1 ml-1">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">Subject Line</label>
                            <span className="text-[10px] text-white/20 font-mono">{message.subject.length} / 100</span>
                        </div>
                        <input
                            type="text"
                            placeholder="e.g. Special Offer for {name}!"
                            className="input-field"
                            value={message.subject}
                            onChange={(e) => setMessage({ subject: e.target.value })}
                            maxLength={100}
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-end mb-1 ml-1">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">Email Body</label>
                            <span className="text-[10px] text-white/20 font-mono">{message.body.split(/\s+/).filter(w => w).length} Words</span>
                        </div>
                        <textarea
                            rows={12}
                            placeholder="Hi {name},..."
                            className="input-field font-mono text-sm leading-relaxed resize-none"
                            value={message.body}
                            onChange={(e) => setMessage({ body: e.target.value })}
                        />
                    </div>

                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-accent/5 border border-accent/10 text-accent/80">
                        <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed">
                            Use <span className="font-bold border-b border-accent/30 py-0.5">{`{name}`}</span> anywhere in the subject or body to automatically insert the recipient's name from your list.
                        </p>
                    </div>
                </div>

                {/* Live Preview Panel */}
                <div className="flex flex-col">
                    <div className="mb-3 ml-1 flex items-center gap-2">
                        <LayoutTemplate className="w-3 h-3 text-white/30" />
                        <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">Live Visualization</label>
                    </div>
                    <div className="flex-1 rounded-3xl bg-[#1A1C24] border border-white/5 p-8 shadow-inner overflow-y-auto">
                        <div className="space-y-6">
                            <div className="pb-6 border-b border-white/5">
                                <p className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-2">Subject</p>
                                <p className="text-xl font-display text-white">
                                    {message.subject ? renderPreview(message.subject) : <span className="opacity-10 italic">Your subject preview...</span>}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-white/20 font-bold mb-4">Body</p>
                                <div className="text-base text-white/60 leading-loose whitespace-pre-wrap">
                                    {renderPreview(message.body)}
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="text-[10px] text-center text-white/10 mt-4 uppercase tracking-widest font-bold">Previewing as: <span className="text-accent">{sampleName}</span></p>
                </div>
            </div>
        </div>
    );
};

export default StepCompose;
