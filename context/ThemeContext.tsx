"use client";

import {
	createContext,
	useContext,
	ReactNode,
	useState,
	useEffect,
} from "react";

interface ThemeContextType {
	isDarkMode: boolean;
	toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeContextProvider({ children }: { children: ReactNode }) {
	const [isDarkMode, setIsDarkMode] = useState(false);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const saved = localStorage.getItem("themeMode");
		const prefersDark = window.matchMedia(
			"(prefers-color-scheme: dark)",
		).matches;
		setIsDarkMode(saved ? saved === "dark" : prefersDark);
		setMounted(true);
	}, []);

	const toggleTheme = () => {
		setIsDarkMode((prev) => {
			const newMode = !prev;
			localStorage.setItem("themeMode", newMode ? "dark" : "light");
			return newMode;
		});
	};

	if (!mounted) {
		return <>{children}</>;
	}

	return (
		<ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useThemeContext() {
	const context = useContext(ThemeContext);
	if (context === undefined) {
		throw new Error("useThemeContext must be used within ThemeContextProvider");
	}
	return context;
}
