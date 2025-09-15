import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./content/**/*.{md,mdx}",
    ],
    theme: {
        extend: {
            colors: { gold: { 500: "#CBA135" } }, // subtle Purdue gold
                fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
                boxShadow: { soft: "0 2px 18px rgba(0,0,0,0.08)" },
                borderRadius: { xl2: "1rem" }
        },
    },
    plugins: [require("@tailwindcss/typography")],
};
export default config;