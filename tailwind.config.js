// tailwind.config.js
export const content = [
  "./src/**/*.{js,ts,jsx,tsx,mdx,html}",
  "./src/app/**/*.{html,js,ts,jsx,tsx}",
  "./src/components/**/*.{html,js,ts,jsx,tsx}",
  "./src/components/Nav.js",
];
export const theme = {
  extend: {
    colors: {
      fortune: "#000000",
      court: {
        darkest: "#031716",
        darker: "#032F30",
        dark: "#0A7075",
        base: "#0C969C",
        light: "#6BA3BE",
        muted: "#274D60",
      },
    },
  },
};
export const plugins = [];
