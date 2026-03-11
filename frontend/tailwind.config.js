/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0F1117",
                foreground: "#F0EEE8",
                accent: "#00D4AA",
                secondary: "#2A2D3A",
            },
            fontFamily: {
                display: ["DM Serif Display", "serif"],
                sans: ["DM Sans", "sans-serif"],
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
