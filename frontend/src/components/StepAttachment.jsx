import React from 'react';
import useStore from '../store';
import { useDropzone } from 'react-dropzone';
import { FileDown, FileCheck, X, FileText, Send, Rocket } from 'lucide-react';
import axios from 'axios';

const StepAttachment = () => {
    const { attachment, setAttachment, credentials, message, recipients, startSending, addLog, updateProgress, setSummary } = useStore();

    const onDrop = (acceptedFiles) => {
        setAttachment(acceptedFiles[0]);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/pdf': ['.pdf'] },
        multiple: false
    });

    const launchBatch = async () => {
        startSending();

        const formData = new FormData();
        formData.append('credentials', JSON.stringify(credentials));
        formData.append('recipients', JSON.stringify(recipients));
        formData.append('subject', message.subject);
        formData.append('body', message.body);
        if (attachment) {
            formData.append('pdf', attachment);
        }

        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                body: formData,
            });

            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = JSON.parse(line.slice(6));

                        if (data.error && !data.index) {
                            addLog({ status: 'failed', recipient: 'Connection', error: data.error, time: new Date().toLocaleTimeString() });
                            break;
                        }

                        if (data.done) {
                            setSummary(data.summary);
                        } else {
                            addLog({
                                status: data.status,
                                recipient: data.recipient,
                                error: data.error,
                                time: new Date().toLocaleTimeString()
                            });
                            updateProgress((data.index / data.total) * 100);
                        }
                    }
                }
            }
        } catch (err) {
            addLog({ status: 'failed', recipient: 'System', error: err.message, time: new Date().toLocaleTimeString() });
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-2 text-center mb-10">
                <h2 className="text-4xl font-display">Finalize</h2>
                <p className="text-white/40 text-sm">Review campaign and attach resources</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Attachment Upload */}
                <div className="space-y-6">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">PDF Attachment</label>

                    {!attachment ? (
                        <div
                            {...getRootProps()}
                            className={`border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center transition-all duration-500 cursor-pointer ${isDragActive ? 'border-accent bg-accent/5' : 'border-white/5 hover:border-white/10 bg-secondary/20'}`}
                        >
                            <input {...getInputProps()} />
                            <FileDown className={`w-12 h-12 mb-4 transition-all duration-500 ${isDragActive ? 'text-accent scale-110' : 'text-white/10'}`} />
                            <p className="text-white/30 text-sm font-medium">Drop PDF file here</p>
                        </div>
                    ) : (
                        <div className="glass p-6 flex items-center justify-between border-accent/20 bg-accent/5 relative group overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold truncate max-w-[200px]">{attachment.name}</p>
                                    <p className="text-[10px] text-white/30 uppercase tracking-widest">{(attachment.size / 1024).toFixed(1)} KB • Click to replace</p>
                                </div>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); setAttachment(null); }}
                                className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center hover:bg-red-500/20 hover:text-red-500 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                            <div {...getRootProps()} className="absolute inset-0 opacity-0 cursor-pointer"><input {...getInputProps()} /></div>
                        </div>
                    )}

                    <div className="p-6 rounded-3xl bg-secondary/20 border border-white/5 space-y-4">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                            <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Campaign Summary</span>
                            <span className="text-[10px] text-accent font-mono">Ready to dispatch</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-white/40">Recipients</span>
                                <span className="font-mono">{recipients.length}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-white/40">Attachments</span>
                                <span className="font-mono">{attachment ? '1 PDF' : 'None'}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-white/40">From</span>
                                <span className="font-mono text-xs">{credentials.email}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Launch Visualization */}
                <div className="flex flex-col items-center justify-center p-8 rounded-3xl border border-accent/20 bg-accent/5 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--tw-accent-color),transparent)]" />
                    <div className="relative z-10 text-center space-y-6">
                        <div className="w-24 h-24 bg-accent rounded-full mx-auto flex items-center justify-center shadow-[0_0_50px_rgba(0,212,170,0.5)] animate-pulse">
                            <Rocket className="w-10 h-10 text-background" />
                        </div>
                        <h3 className="text-2xl font-display">Ready for Launch?</h3>
                        <p className="text-sm text-white/40 max-w-[200px] mx-auto leading-relaxed">Your campaign is validated and ready for the mail server.</p>

                        <button
                            onClick={launchBatch}
                            className="btn-primary w-full flex items-center justify-center gap-3 text-lg"
                        >
                            <Send className="w-5 h-5" />
                            Start Sending
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepAttachment;
