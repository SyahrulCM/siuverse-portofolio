// Tailwind config: font & container (dipindah dari <script> di <head>)
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { 
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Noto Sans", "Ubuntu", "Cantarell", "Helvetica Neue", "Arial", "sans-serif"] 
      },
      maxWidth: { content: "72rem" },
    },
  },
  darkMode: "class",
};