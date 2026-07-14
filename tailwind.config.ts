import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#071d24", creek: "#087a71", sun: "#f5b942" }, fontFamily: { display: ["Georgia", "serif"] } } }, plugins: [] };
export default config;
