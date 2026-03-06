/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0A0A0A",
                card: "#1A1A1A",
                accent: "#00F5D4",
                textMain: "#E5E5E5"
            }
        },
    },
    plugins: [],
}
