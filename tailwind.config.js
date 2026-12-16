/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
      },
      colors: {
        night: "var(--night)",
        surface: "var(--surface)",
        text: "var(--text)",
        muted: "var(--muted)",
        cyan: "var(--cyan)",
        white: "var(--white)",
      },
      maxWidth: { site: "var(--site-width)" },
      borderRadius: { panel: "var(--radius-panel)" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
