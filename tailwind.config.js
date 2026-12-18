import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
      darkMode: "class",
      theme: {
        extend: {
          "colors": {
            "on-primary": "#000000",
            "error-container": "#27272a",
            "on-secondary": "#000000",
            "on-background": "#ffffff",
            "on-secondary-fixed-variant": "#27272a",
            "secondary-container": "#27272a",
            "on-secondary-fixed": "#000000",
            "surface-container-high": "#1a1a1c",
            "primary": "#ffffff",
            "secondary-fixed-dim": "#d4d4d8",
            "primary-container": "#e4e4e7",
            "on-primary-container": "#000000",
            "on-surface-variant": "#a1a1aa",
            "surface-tint": "#ffffff",
            "tertiary-fixed-dim": "#d4d4d8",
            "background": "#000000",
            "on-surface": "#ffffff",
            "on-secondary-container": "#e4e4e7",
            "tertiary-container": "#27272a",
            "secondary": "#d4d4d8",
            "on-tertiary-fixed-variant": "#27272a",
            "surface": "#000000",
            "on-tertiary-container": "#ffffff",
            "surface-container": "#0e0e10",
            "on-tertiary": "#000000",
            "error": "#ffffff",
            "on-error-container": "#ffffff",
            "surface-variant": "#18181b",
            "outline": "#71717a",
            "tertiary": "#e4e4e7",
            "on-error": "#000000",
            "tertiary-fixed": "#f4f4f5",
            "surface-dim": "#000000",
            "surface-container-highest": "#27272a",
            "surface-container-low": "#09090b",
            "primary-fixed-dim": "#d4d4d8",
            "surface-container-lowest": "#000000",
            "primary-fixed": "#ffffff",
            "outline-variant": "#27272a",
            "secondary-fixed": "#f4f4f5",
            "on-primary-fixed-variant": "#18181b",
            "inverse-primary": "#000000",
            "inverse-surface": "#ffffff",
            "on-primary-fixed": "#000000",
            "surface-bright": "#27272a",
            "inverse-on-surface": "#000000",
            "on-tertiary-fixed": "#000000"
          },
          "borderRadius": {
            "DEFAULT": "0.125rem",
            "lg": "0.25rem",
            "xl": "0.5rem",
            "full": "0.75rem"
          },
          "spacing": {
            "space-xs": "0.25rem",
            "margin": "1.5rem",
            "space-lg": "1.5rem",
            "space-md": "1rem",
            "gutter": "1.5rem",
            "space-sm": "0.5rem",
            "space-xl": "3rem"
          },
          "fontFamily": {
            "display-lg": ["Space Grotesk"],
            "display-lg-mobile": ["Space Grotesk"],
            "label-lg": ["JetBrains Mono"],
            "headline-lg": ["Space Grotesk"],
            "headline-lg-mobile": ["Space Grotesk"],
            "body-lg": ["Inter"],
            "body-sm": ["Inter"],
            "label-sm": ["JetBrains Mono"],
            "headline-md": ["Space Grotesk"],
            "body-md": ["Inter"],
            "headline-sm": ["Space Grotesk"]
          },
          "fontSize": {
            "display-lg": ["56px", { "lineHeight": "60px", "letterSpacing": "-0.03em", "fontWeight": "600" }],
            "display-lg-mobile": ["36px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "600" }],
            "label-lg": ["13px", { "lineHeight": "18px", "letterSpacing": "0.04em", "fontWeight": "500" }],
            "headline-lg": ["36px", { "lineHeight": "42px", "letterSpacing": "-0.02em", "fontWeight": "600" }],
            "headline-lg-mobile": ["28px", { "lineHeight": "34px", "letterSpacing": "-0.02em", "fontWeight": "600" }],
            "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
            "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
            "label-sm": ["11px", { "lineHeight": "16px", "letterSpacing": "0.06em", "fontWeight": "500" }],
            "headline-md": ["24px", { "lineHeight": "30px", "letterSpacing": "-0.01em", "fontWeight": "500" }],
            "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
            "headline-sm": ["18px", { "lineHeight": "24px", "letterSpacing": "-0.01em", "fontWeight": "500" }]
          }
        }
      },
  content: ['./index.html', './src/**/*.{js,jsx}'],
  plugins: [forms, containerQueries],
};
