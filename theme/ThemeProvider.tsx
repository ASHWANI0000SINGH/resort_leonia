"use client";

import {
	createTheme,
	ThemeProvider as MUIThemeProvider,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ReactNode, useMemo, useState, useEffect } from "react";

interface ThemeProviderProps {
	children: ReactNode;
}

export const useThemeMode = () => {
	const [mode, setMode] = useState<"light" | "dark">("light");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const saved = localStorage.getItem("themeMode") as "light" | "dark" | null;
		const prefersDark = window.matchMedia(
			"(prefers-color-scheme: dark)",
		).matches;
		setMode(saved || (prefersDark ? "dark" : "light"));
		setMounted(true);
	}, []);

	const toggleTheme = () => {
		setMode((prev) => {
			const newMode = prev === "light" ? "dark" : "light";
			localStorage.setItem("themeMode", newMode);
			return newMode;
		});
	};

	return { mode, toggleTheme, mounted };
};

const lightTheme = createTheme({
	palette: {
		mode: "light",
		primary: {
			main: "#1b5e3f",
			light: "#2d7e52",
			dark: "#0f3a25",
		},
		secondary: {
			main: "#d4af37",
			light: "#e8c547",
			dark: "#aa8c1f",
		},
		background: {
			default: "#f5f3f0",
			paper: "#ffffff",
		},
		text: {
			primary: "#1a1a1a",
			secondary: "#666666",
		},
	},
	typography: {
		fontFamily: [
			"-apple-system",
			"BlinkMacSystemFont",
			'"Segoe UI"',
			"Roboto",
			'"Helvetica Neue"',
			"Arial",
			"sans-serif",
		].join(","),
		h1: {
			fontSize: "3.5rem",
			fontWeight: 300,
			letterSpacing: "-0.01562em",
		},
		h2: {
			fontSize: "2.75rem",
			fontWeight: 300,
			letterSpacing: "-0.0083em",
		},
		h3: {
			fontSize: "2.2rem",
			fontWeight: 400,
		},
		h4: {
			fontSize: "1.75rem",
			fontWeight: 400,
		},
		h5: {
			fontSize: "1.25rem",
			fontWeight: 500,
		},
		h6: {
			fontSize: "1rem",
			fontWeight: 500,
		},
		body1: {
			fontSize: "1rem",
			lineHeight: 1.6,
		},
	},
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: "none",
					fontSize: "1rem",
					fontWeight: 500,
					padding: "12px 32px",
					borderRadius: "4px",
				},
				contained: {
					boxShadow: "none",
					"&:hover": {
						boxShadow: "0 4px 12px rgba(27, 94, 63, 0.3)",
					},
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: "8px",
					boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
				},
			},
		},
	},
});

const darkTheme = createTheme({
	palette: {
		mode: "dark",
		primary: {
			main: "#4db878",
			light: "#6ec892",
			dark: "#2d8a5f",
		},
		secondary: {
			main: "#d4af37",
			light: "#e8c547",
			dark: "#aa8c1f",
		},
		background: {
			default: "#0a0e27",
			paper: "#1a1f3a",
		},
		text: {
			primary: "#f5f3f0",
			secondary: "#b0b0b0",
		},
	},
	typography: {
		fontFamily: [
			"-apple-system",
			"BlinkMacSystemFont",
			'"Segoe UI"',
			"Roboto",
			'"Helvetica Neue"',
			"Arial",
			"sans-serif",
		].join(","),
		h1: {
			fontSize: "3.5rem",
			fontWeight: 300,
			letterSpacing: "-0.01562em",
		},
		h2: {
			fontSize: "2.75rem",
			fontWeight: 300,
			letterSpacing: "-0.0083em",
		},
		h3: {
			fontSize: "2.2rem",
			fontWeight: 400,
		},
		h4: {
			fontSize: "1.75rem",
			fontWeight: 400,
		},
		h5: {
			fontSize: "1.25rem",
			fontWeight: 500,
		},
		h6: {
			fontSize: "1rem",
			fontWeight: 500,
		},
		body1: {
			fontSize: "1rem",
			lineHeight: 1.6,
		},
	},
	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					textTransform: "none",
					fontSize: "1rem",
					fontWeight: 500,
					padding: "12px 32px",
					borderRadius: "4px",
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: "8px",
					boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
				},
			},
		},
	},
});

export function ThemeProvider({ children }: ThemeProviderProps) {
	const { mode } = useThemeMode();

	const theme = useMemo(
		() => (mode === "light" ? lightTheme : darkTheme),
		[mode],
	);

	return (
		<MUIThemeProvider theme={theme}>
			<CssBaseline />
			{children}
		</MUIThemeProvider>
	);
}
