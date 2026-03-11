import React from 'react';
import useStore from './store';
import { Mail, Users, PenTool, Paperclip, ChevronRight, ChevronLeft, Rocket } from 'lucide-react';
import StepCredentials from './components/StepCredentials';
import StepRecipients from './components/StepRecipients';
import StepCompose from './components/StepCompose';
import StepAttachment from './components/StepAttachment';
import SendProgress from './components/SendProgress';

const steps = [
    { id: 1, name: 'Account', icon: Mail },
    { id: 2, name: 'Recipients', icon: Users },
    { id: 3, name: 'Compose', icon: PenTool },
    { id: 4, name: 'Finalize', icon: Paperclip },
];

function App() {
    const { step, setStep, sending } = useStore();

    if (sending.active) {
        return <SendProgress />;
    }

    const CurrentStep = [
        null,
        StepCredentials,
        StepRecipients,
        StepCompose,
        StepAttachment
    ][step];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-12">
            {/* Header */}
            <div className="w-full max-w-4xl flex items-center justify-between mb-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/30 shadow-[0_0_15px_rgba(0,212,170,0.2)]">
                        <Mail className="text-accent w-6 h-6" />
                    </div>
                    <h1 className="text-3xl font-display font-medium tracking-tight">MailBlast <span className="text-accent">Pro</span></h1>
                </div>
                <div className="text-white/40 font-sans text-sm tracking-widest uppercase">
                    Step <span className="text-white font-bold">{step}</span> of 4
                </div>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full max-w-2xl mb-12 relative flex justify-between items-center px-2">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0" />
                {steps.map((s) => (
                    <div key={s.id} className="relative z-10 flex flex-col items-center group cursor-pointer" onClick={() => step > s.id && setStep(s.id)}>
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border ${step >= s.id ? 'bg-accent border-accent shadow-[0_0_20px_rgba(0,212,170,0.3)]' : 'bg-background border-white/10 group-hover:border-white/30'}`}>
                            <s.icon className={`w-5 h-5 transition-colors ${step >= s.id ? 'text-background' : 'text-white/40'}`} />
                        </div>
                        <span className={`absolute -bottom-7 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-colors ${step >= s.id ? 'text-accent' : 'text-white/20'}`}>
                            {s.name}
                        </span>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div className="w-full max-w-4xl glass p-8 md:p-12 shadow-2xl min-h-[500px] flex flex-col">
                <div className="flex-1">
                    <CurrentStep />
                </div>

                {/* Navigation Buttons */}
                <div className="mt-12 flex justify-between items-center">
                    <button
                        disabled={step === 1}
                        onClick={() => setStep(step - 1)}
                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors disabled:opacity-0"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Back
                    </button>

                    {step < 4 ? (
                        <button onClick={() => setStep(step + 1)} className="btn-primary flex items-center gap-2 group">
                            Next Step
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    ) : (
                        <button className="btn-primary flex items-center gap-3 px-10 group" onClick={() => {/* Initiated in component */ }}>
                            <Rocket className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                            Launch Campaign
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
