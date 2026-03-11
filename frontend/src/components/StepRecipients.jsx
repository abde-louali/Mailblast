import React, { useState } from 'react';
import useStore from '../store';
import { useDropzone } from 'react-dropzone';
import { FileSpreadsheet, CheckCircle2, UploadCloud, ChevronDown } from 'lucide-react';
import axios from 'axios';

const StepRecipients = () => {
    const { recipients, setRecipients } = useStore();
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);

    const onDrop = async (acceptedFiles) => {
        const file = acceptedFiles[0];
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const { data } = await axios.post('/api/upload-excel', formData);
            setRecipients(data.recipients);
            setPreview(data);
        } catch (err) {
            alert("Error processing Excel file: " + (err.response?.data?.detail || err.message));
        } finally {
            setLoading(false);
        }
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'], 'application/vnd.ms-excel': ['.xls'] },
        multiple: false
    });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-2 text-center mb-10">
                <h2 className="text-4xl font-display">Recipients</h2>
                <p className="text-white/40 text-sm">Upload your audience database</p>
            </div>

            <div
                {...getRootProps()}
                className={`group relative border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center transition-all duration-500 cursor-pointer ${isDragActive ? 'border-accent bg-accent/5' : 'border-white/5 hover:border-white/10 bg-secondary/20'}`}
            >
                <input {...getInputProps()} />
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${isDragActive ? 'bg-accent text-background rotate-12' : 'bg-background text-white/20 group-hover:bg-secondary group-hover:text-accent'}`}>
                    {loading ? <UploadCloud className="w-8 h-8 animate-bounce" /> : <FileSpreadsheet className="w-8 h-8" />}
                </div>
                <p className="text-lg font-medium tracking-tight mb-2">
                    {loading ? 'Processing file...' : isDragActive ? 'Drop it here' : 'Drop Excel file or click to browse'}
                </p>
                <p className="text-sm text-white/20 uppercase tracking-widest font-bold">.xlsx or .xls only</p>

                <div className="absolute inset-x-0 bottom-0 h-1 overflow-hidden rounded-b-3xl">
                    {loading && <div className="h-full bg-accent w-full animate-shimmer" />}
                </div>
            </div>

            {preview && (
                <div className="space-y-6 pt-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            {preview.count} Recipients Loaded
                        </h3>
                        <div className="bg-accent/10 text-accent text-[10px] px-3 py-1 rounded-full border border-accent/20 font-bold tracking-widest uppercase">
                            Preview Mode
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/5 overflow-hidden bg-secondary/10">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/5 text-[10px] text-white/40 uppercase tracking-widest font-bold">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email Address</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {preview.preview.map((recp, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 text-sm text-white/60 font-medium group-hover:text-white transition-colors">
                                            {recp.name || <span className="text-white/10">—</span>}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-accent/80 font-mono tracking-tight group-hover:text-accent transition-colors">
                                            {recp.email}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StepRecipients;
