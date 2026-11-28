const rootElement = document.documentElement;
const themeToggleButton = document.getElementById("theme-toggle");

// แก้ไขข้อความบนปุ่มสลับโหมดสีได้ที่นี่
const THEME_LABELS = {
  light: "โหมดมืด",
  dark: "โหมดสว่าง",
};

function applyTheme(theme) {
  rootElement.setAttribute("data-bs-theme", theme);
  const isDark = theme === "dark";
  themeToggleButton.textContent = THEME_LABELS[theme];
  themeToggleButton.setAttribute("aria-pressed", String(isDark));
}

if (themeToggleButton) {
  const initialTheme = rootElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
  applyTheme(initialTheme);

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}
