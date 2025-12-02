module.exports = {
  theme: {
    extend: {
      boxShadow: {
        neumorphic: "8px 8px 16px #bfc6d1, -8px -8px 16px #ffffff",
        "neumorphic-inset":
          "inset 4px 4px 8px #bfc6d1, inset -4px -4px 8px #ffffff",
        "neumorphic-circle": "6px 6px 12px #bfc6d1, -6px -6px 12px #ffffff",
      },
      borderRadius: {
        neumorphic: "2rem",
        circle: "50%",
      },
      colors: {
        "neumorphic-bg": "#e6ecf5",
        "neumorphic-surface": "#f4f7fa",
        "neumorphic-border": "#e0e5ec",
      },
    },
  },
};
