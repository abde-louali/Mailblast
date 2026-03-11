import { create } from 'zustand';

const useStore = create((set) => ({
    step: 1,
    credentials: {
        email: '',
        password: '',
        smtp_host: 'smtp.gmail.com',
        smtp_port: 465,
        provider: 'Gmail'
    },
    recipients: [],
    message: {
        subject: '',
        body: ''
    },
    attachment: null,
    sending: {
        active: false,
        paused: false,
        progress: 0,
        logs: [],
        summary: { sent: 0, failed: 0 }
    },

    setStep: (step) => set({ step }),
    setCredentials: (creds) => set((state) => ({ credentials: { ...state.credentials, ...creds } })),
    setRecipients: (recps) => set({ recipients: recps }),
    setMessage: (msg) => set((state) => ({ message: { ...state.message, ...msg } })),
    setAttachment: (file) => set({ attachment: file }),

    startSending: () => set((state) => ({
        sending: { ...state.sending, active: true, logs: [], progress: 0, summary: { sent: 0, failed: 0 } }
    })),
    addLog: (log) => set((state) => ({
        sending: { ...state.sending, logs: [log, ...state.sending.logs] }
    })),
    updateProgress: (p) => set((state) => ({
        sending: { ...state.sending, progress: p }
    })),
    setSummary: (sum) => set((state) => ({
        sending: { ...state.sending, summary: sum }
    })),
    reset: () => set({
        step: 1,
        recipients: [],
        message: { subject: '', body: '' },
        attachment: null,
        sending: { active: false, paused: false, progress: 0, logs: [], summary: { sent: 0, failed: 0 } }
    })
}));

export default useStore;
