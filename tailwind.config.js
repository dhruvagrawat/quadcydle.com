/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./components/**/*.{js,ts,jsx,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    fontFamily: {
      sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      // The decorative serif was retired; anything still asking for it gets the sans.
      serif: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
    },
    // html font-size is 62.5%, so 1rem = 10px.
    fontSize: {
      xs: ["1.2rem", "1.5"],
      sm: ["1.4rem", "1.5"],
      md: ["1.6rem", "1.6"],
      base: ["1.6rem", "1.6"],
      lg: ["1.8rem", "1.55"],
      xl: ["2rem", "1.4"],
      "2xl": ["2.4rem", "1.3"],
      "3xl": ["2.8rem", "1.2"],
      "4xl": ["3.2rem", "1.15"],
      "5xl": ["3.6rem", "1.1"],
      "6xl": ["4rem", "1.08"],
      "7xl": ["4.8rem", "1.05"],
      "8xl": ["5.6rem", "1.02"],
      "9xl": ["6.4rem", "1"],
      // Headline sizes. Kept deliberately modest: big enough to lead, never shouting.
      "display-sm": ["clamp(3.2rem, 4.4vw, 5.2rem)", "1.08"],
      display: ["clamp(3.8rem, 5.6vw, 6.8rem)", "1.04"],
      "display-xl": ["clamp(4rem, 6vw, 7.2rem)", "1.02"],
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: "#000",
      white: "#fff",
      ink: {
        DEFAULT: "#08090A",
        50: "#0F1012",
        100: "#16171A",
        200: "#212226",
      },
      bone: {
        DEFAULT: "#EDEDEF",
        dim: "#A1A1AA",
      },
      // Brand orange — used sparingly for small accents only.
      ember: {
        DEFAULT: "#F26B3A",
        soft: "#F58E66",
      },
      periwinkle: "#8B9CF7",
      lime: "#B5D96A",
      orchid: "#D5B3F0",
      line: "rgba(255, 255, 255, 0.08)",
      // Legacy token names kept so older pages pick up the new palette.
      "off-white": "#EDEDEF",
      "transparent-white": "rgba(255, 255, 255, 0.06)",
      background: "#08090A",
      grey: "#8A8F98",
      "grey-dark": "#16171A",
      "primary-text": "#A1A1AA",
    },
    spacing: {
      0: "0",
      px: "1px",
      0.5: "0.2rem",
      1: "0.4rem",
      1.5: "0.6rem",
      2: "0.8rem",
      2.5: "1rem",
      3: "1.2rem",
      3.5: "1.4rem",
      4: "1.6rem",
      5: "2rem",
      6: "2.4rem",
      7: "2.8rem",
      8: "3.2rem",
      9: "3.6rem",
      10: "4rem",
      11: "4.4rem",
      12: "4.8rem",
      13: "5.2rem",
      14: "5.6rem",
      15: "6rem",
      16: "6.4rem",
      20: "8rem",
      24: "9.6rem",
      28: "11.2rem",
      32: "12.8rem",
      36: "14.4rem",
      40: "16rem",
      48: "19.2rem",
      "navigation-height": "var(--navigation-height)",
    },
    extend: {
      // Tailwind's defaults assume 1rem = 16px; restate them for the 10px root.
      borderRadius: {
        sm: "0.4rem",
        DEFAULT: "0.6rem",
        md: "0.6rem",
        lg: "0.8rem",
        xl: "1.2rem",
        "2xl": "1.6rem",
        "3xl": "2rem",
      },
      maxWidth: {
        site: "120rem",
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(180deg, #FFFFFF 0%, #D4D4D8 100%)",
        "page-gradient": "none",
        "glass-gradient":
          "linear-gradient(rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.04) 100%)",
      },
      boxShadow: {
        primary: "0 1px 0 rgba(255,255,255,0.06) inset, 0 8px 24px rgba(0,0,0,0.4)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
        quart: "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
        pulse: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.35 },
        },
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        pulse: "pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
