/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne","sans-serif"],
        body: ["DM Sans","sans-serif"],
      },
      colors: {
        navy: { 950:"#04111f", 900:"#071828", 800:"#0b2138", 700:"#102a48", 600:"#163556", 500:"#1d4470" },
        gold: { DEFAULT:"#f0b429", light:"#fcd34d", dark:"#c98b05" },
        red: { school:"#e02020" },
        jade: { DEFAULT:"#10b981", light:"#34d399" },
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "slide-in": "slideIn 0.4s ease forwards",
        "pulse-dot": "pulseDot 2s infinite",
      },
      keyframes: {
        fadeUp: { "0%":{"opacity":"0","transform":"translateY(20px)"},"100%":{"opacity":"1","transform":"translateY(0)"} },
        slideIn: { "0%":{"opacity":"0","transform":"translateX(-20px)"},"100%":{"opacity":"1","transform":"translateX(0)"} },
        pulseDot: { "0%,100%":{"opacity":"1"},"50%":{"opacity":"0.4"} },
      }
    }
  },
  plugins: []
}
