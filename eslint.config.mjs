import js from "@eslint/js";
import globals from "globals";

// Scripts clásicos (sin import/export): cada archivo de datos declara su variable global
// y main.js las usa. Hasta ESP-07 (espacio de nombres), main.js las declara aquí como globales.
const base = { ecmaVersion: 2022, sourceType: "script" };

export default [
  { ignores: ["assets/**", "docs/**", "node_modules/**"] },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: { ...base, globals: { ...globals.browser } },
    rules: {
      // Los datos se declaran en un archivo y se usan en otro.
      "no-unused-vars": ["error", { vars: "local" }],
    },
  },
  {
    files: ["js/main.js"],
    languageOptions: {
      ...base,
      globals: { ...globals.browser, EN: "readonly", PROYECTOS: "readonly", TRAYECTORIA: "readonly", FORMACION: "readonly" },
    },
  },
];
