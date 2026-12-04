import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed-variant": "#93000d",
        "on-secondary-container": "#fffbff",
        "surface-bright": "#FFFFFF",
        "secondary-container": "#e41f25",
        "inverse-surface": "#2a313d",
        "on-background": "#151c27",
        "surface": "#FFFFFF",
        "on-secondary": "#ffffff",
        "on-error-container": "#93000a",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-fixed-variant": "#2f2ebe",
        "on-primary-fixed-variant": "#474747",
        "surface-variant": "#dce2f3",
        "primary-fixed": "#e2e2e2",
        "primary": "#000000",
        "primary-fixed-dim": "#c6c6c6",
        "on-surface-variant": "#4c4546",
        "on-primary-container": "#848484",
        "tertiary-container": "#07006c",
        "on-tertiary-container": "#7073ff",
        "on-tertiary": "#ffffff",
        "surface-dim": "#d3daea",
        "secondary": "#bb0014",
        "outline-variant": "#cfc4c5",
        "background": "#FFFFFF",
        "tertiary-fixed": "#e1e0ff",
        "secondary-fixed-dim": "#ffb4ab",
        "on-primary": "#ffffff",
        "outline": "#7e7576",
        "error-container": "#ffdad6",
        "surface-tint": "#5e5e5e",
        "inverse-primary": "#c6c6c6",
        "on-tertiary-fixed": "#07006c",
        "surface-container-low": "#f0f3ff",
        "surface-container-highest": "#dce2f3",
        "tertiary": "#000000",
        "on-primary-fixed": "#1b1b1b",
        "error": "#ba1a1a",
        "tertiary-fixed-dim": "#c0c1ff",
        "surface-container-high": "#e2e8f8",
        "secondary-fixed": "#ffdad6",
        "on-secondary-fixed": "#410002",
        "on-surface": "#151c27",
        "primary-container": "#1b1b1b",
        "on-error": "#ffffff",
        "inverse-on-surface": "#ebf1ff",
        "surface-container": "#e7eefe"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "stack-xl": "160px",
        "container-max": "1280px",
        "stack-md": "24px",
        "stack-lg": "80px",
        "gutter": "24px",
        "unit": "4px",
        "stack-sm": "12px",
        "margin-mobile": "20px"
      },
      fontFamily: {
        "headline-lg-mobile": ["Inter"],
        "label-sm": ["Inter"],
        "body-lg": ["Inter"],
        "headline-lg": ["Inter"],
        "body-md": ["Inter"],
        "display-lg": ["Inter"],
        "label-md": ["Inter"],
        "headline-md": ["Inter"],
        "sans": ["M Saans 652", "sans-serif"]
      },
      fontSize: {
        "headline-md": ["32px", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6", letterSpacing: "-0.01em", fontWeight: "400" }],
        "headline-sm": ["20px", { lineHeight: "1.3", fontWeight: "600" }],
        "display-lg": ["48px", { lineHeight: "1.15", letterSpacing: "-0.03em", fontWeight: "700" }],
        "body-md": ["15px", { lineHeight: "1.5", fontWeight: "400" }],
        "display-xl": ["72px", { lineHeight: "1.1", letterSpacing: "-0.04em", fontWeight: "700" }],
        "label-md": ["13px", { lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "500" }],
        "display-lg-mobile": ["36px", { lineHeight: "1.2", fontWeight: "700" }]
      }
    }
  }
}
