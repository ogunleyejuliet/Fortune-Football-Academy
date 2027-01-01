import React, { useEffect } from "react";
import type { Preview } from "@storybook/nextjs-vite";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../src/app/globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

type ThemeChoice = "light" | "dark" | "system";

function applyResolvedTheme(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "dark") {
    root.setAttribute("data-theme", "dark");
    return;
  }
  if (choice === "light") {
    root.removeAttribute("data-theme");
    return;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Global theme for components",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "system", title: "System", icon: "browser" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (Story, context) => {
      const themeChoice = (context.globals.theme as ThemeChoice) ?? "light";

      useEffect(() => {
        document.documentElement.classList.add(plusJakartaSans.variable);
        applyResolvedTheme(themeChoice);

        if (themeChoice !== "system") return;

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = () => applyResolvedTheme("system");
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
      }, [themeChoice]);

      return <Story />;
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      options: {
        mobile: {
          name: "Mobile (320px)",
          styles: { width: "320px", height: "640px" },
        },
        tablet: {
          name: "Tablet (768px)",
          styles: { width: "768px", height: "1024px" },
        },
        desktop: {
          name: "Desktop (1024px)",
          styles: { width: "1024px", height: "768px" },
        },
        wide: {
          name: "Wide Desktop (1440px)",
          styles: { width: "1440px", height: "900px" },
        },
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
