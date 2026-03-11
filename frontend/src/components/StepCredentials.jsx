import React, { useState } from 'react';
import useStore from '../store';
import { ShieldCheck, ShieldAlert, Loader2, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const SMTP_PRESETS = {
    Gmail: { host: 'smtp.gmail.com', port: 465 },
    Outlook: { host: 'smtp-mail.outlook.com', port: 587 },
    Yahoo: { host: 'smtp.mail.yahoo.com', port: 465 },
    Custom: { host: '', port: '' },
};

const StepCredentials = () => {
    const { credentials, setCredentials } = useStore();
    const [showPassword, setShowPassword] = useState(false);
    const [testing, setTesting] = useState(false);
    const [testResult, setTestResult] = useState(null);

    const handleProviderChange = (e) => {
        const provider = e.target.value;
        setCredentials({
            provider,
            smtp_host: SMTP_PRESETS[provider].host,
            smtp_port: SMTP_PRESETS[provider].port
        });
    };

    const testConnection = async () => {
        if (!credentials.email || !credentials.password) return;
        setTesting(true);
        setTestResult(null);
        try {
            const { data } = await axios.post('/api/test-connection', credentials);
            setTestResult(data.success ? 'success' : 'error');
        } catch (err) {
            setTestResult('error');
        } finally {
            setTesting(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-2 text-center mb-10">
                <h2 className="text-4xl font-display">Authentication</h2>
                <p className="text-white/40 text-sm">Securely connect your mail gateway</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">Sender Email</label>
                    <input
                        type="email"
                        placeholder="sender@domain.com"
                        className="input-field"
                        value={credentials.email}
                        onChange={(e) => setCredentials({ email: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">App Password</label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="••••••••••••••••"
                            className="input-field pr-12"
                            value={credentials.password}
                            onChange={(e) => setCredentials({ password: e.target.value })}
                        />
                        <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-accent transition-colors"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">Provider</label>
                    <select
                        className="input-field appearance-none cursor-pointer"
                        value={credentials.provider}
                        onChange={handleProviderChange}
                    >
                        {Object.keys(SMTP_PRESETS).map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">SMTP Host</label>
                    <input
                        type="text"
                        placeholder="smtp.domain.com"
                        className="input-field"
                        value={credentials.smtp_host}
                        onChange={(e) => setCredentials({ smtp_host: e.target.value })}
                        disabled={credentials.provider !== 'Custom'}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">Port</label>
                    <input
                        type="number"
                        placeholder="465"
                        className="input-field"
                        value={credentials.smtp_port}
                        onChange={(e) => setCredentials({ smtp_port: e.target.value })}
                        disabled={credentials.provider !== 'Custom'}
                    />
                </div>
            </div>

            <div className="flex flex-col items-center pt-6">
                <button
                    onClick={testConnection}
                    disabled={testing || !credentials.email || !credentials.password}
                    className={`flex items-center gap-3 px-8 py-3 rounded-full border transition-all duration-300 ${testResult === 'success' ? 'border-accent text-accent' : testResult === 'error' ? 'border-red-500/50 text-red-400' : 'border-white/10 text-white/40 hover:border-white/20'}`}
                >
                    {testing ? <Loader2 className="w-4 h-4 animate-spin" /> : testResult === 'success' ? <ShieldCheck className="w-4 h-4" /> : testResult === 'error' ? <ShieldAlert className="w-4 h-4" /> : null}
                    {testing ? 'Testing...' : testResult === 'success' ? 'Connected' : testResult === 'error' ? 'Connection Failed' : 'Test Connection'}
                </button>
                <p className="text-[10px] text-white/20 mt-4 max-w-sm text-center">
                    Using Gmail? Make sure 2FA is enabled and use an <a href="https://myaccount.google.com/apppasswords" target="_blank" className="text-accent/50 hover:text-accent underline">App Password</a>.
                </p>
            </div>
        </div>
    );
};

export default StepCredentials;
