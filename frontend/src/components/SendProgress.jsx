import React, { useEffect, useRef } from 'react';
import useStore from '../store';
import { CheckCircle2, XCircle, Clock, BarChart3, RotateCcw, Download } from 'lucide-react';
import confetti from 'canvas-confetti';

const SendProgress = () => {
    const { sending, reset } = useStore();
    const logRef = useRef(null);

    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = 0;
        }
    }, [sending.logs]);

    useEffect(() => {
        if (sending.summary.sent > 0 && sending.progress === 100) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#00D4AA', '#F0EEE8', '#2A2D3A']
            });
        }
    }, [sending.progress, sending.summary.sent]);

    const exportLogs = () => {
        const csv = [
            ['Time', 'Recipient', 'Status', 'Error'],
            ...sending.logs.map(l => [l.time, l.recipient, l.status, l.error || ''])
        ].map(e => e.join(',')).join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', 'mailblast_log.csv');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col p-8 sm:p-12 animate-in fade-in duration-1000">
            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Progress & Logs (Left 2 Columns) */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${sending.active && sending.progress < 100 ? 'bg-accent animate-pulse' : 'bg-white/20'}`} />
                            <h2 className="text-2xl font-display">Campaign Pulse</h2>
                        </div>
                        <div className="font-mono text-sm text-white/40 tracking-widest uppercase">
                            {sending.progress.toFixed(0)}% Complete
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-4 w-full bg-secondary/30 rounded-full overflow-hidden border border-white/5 p-1 relative">
                        <div
                            className="h-full bg-accent rounded-full transition-all duration-500 relative"
                            style={{ width: `${sending.progress}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                            <div className="absolute inset-0 shadow-[0_0_20px_rgba(0,212,170,0.4)]" />
                        </div>
                    </div>

                    {/* Live Logs */}
                    <div className="glass h-[500px] flex flex-col overflow-hidden relative">
                        <div className="p-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-white/30">Live Activity Feed</span>
                            <span className="text-[10px] font-mono text-accent">Real-time Stream</span>
                        </div>
                        <div ref={logRef} className="flex-1 overflow-y-auto p-4 space-y-2 font-mono scroll-smooth">
                            {sending.logs.length === 0 && (
                                <div className="h-full flex flex-col items-center justify-center text-white/10 space-y-4">
                                    <Clock className="w-12 h-12 animate-spin-slow opacity-20" />
                                    <p className="uppercase tracking-[0.3em] text-[10px] font-bold">Synchronizing with server...</p>
                                </div>
                            )}
                            {sending.logs.map((log, i) => (
                                <div key={i} className={`flex items-center justify-between p-3 rounded-xl border animate-in slide-in-from-left-4 duration-500 ${log.status === 'success' ? 'bg-accent/5 border-accent/10' : 'bg-red-500/5 border-red-500/10'}`}>
                                    <div className="flex items-center gap-4">
                                        <span className="text-white/20 text-[10px] shrink-0">{log.time}</span>
                                        <span className="text-sm font-medium truncate max-w-[200px] sm:max-w-md">{log.recipient}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {log.status === 'success' ? (
                                            <div className="text-accent flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                                                <CheckCircle2 className="w-3 h-3" /> Sent
                                            </div>
                                        ) : (
                                            <div className="text-red-500 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest group relative">
                                                <XCircle className="w-3 h-3" /> Error
                                                <div className="absolute bottom-full right-0 mb-2 invisible group-hover:visible bg-secondary text-white p-2 rounded text-[10px] whitespace-nowrap border border-white/10 z-50">
                                                    {log.error}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats Panel (Right Column) */}
                <div className="space-y-8">
                    <div className="h-full flex flex-col gap-6">
                        <div className="glass p-8 flex-1 flex flex-col justify-center gap-8">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-white/30 mb-2">
                                    <BarChart3 className="w-4 h-4" />
                                    <span className="text-[10px] uppercase font-bold tracking-widest">Campaign Metrics</span>
                                </div>
                                <h3 className="text-3xl font-display">Status Report</h3>
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="p-4 rounded-2xl bg-accent/5 border border-accent/10">
                                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Successfully Sent</p>
                                    <p className="text-4xl font-display text-accent">{sending.summary.sent}</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
                                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Transmission Failures</p>
                                    <p className="text-4xl font-display text-red-500">{sending.summary.failed}</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Queue Remaining</p>
                                    <p className="text-4xl font-display text-white/40">
                                        {Math.max(0, useStore.getState().recipients.length - (sending.summary.sent + sending.summary.failed))}
                                    </p>
                                </div>
                            </div>

                            {sending.progress === 100 && (
                                <div className="space-y-3 pt-6 animate-in fade-in zoom-in duration-500">
                                    <button onClick={exportLogs} className="btn-primary w-full flex items-center justify-center gap-3">
                                        <Download className="w-4 h-4" /> Export Results
                                    </button>
                                    <button
                                        onClick={reset}
                                        className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/20 transition-all font-bold text-sm"
                                    >
                                        <RotateCcw className="w-4 h-4" /> New Campaign
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SendProgress;
