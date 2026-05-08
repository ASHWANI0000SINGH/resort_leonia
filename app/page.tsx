"use client";

import {
	ThemeProvider,
	createTheme,
	useTheme,
	useMediaQuery,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { GallerySection } from "@/components/GallerySection";
import { EventsSection } from "@/components/EventsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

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

function ClientContent() {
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
		return null;
	}

	const theme = isDarkMode ? darkTheme : lightTheme;

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box sx={{ backgroundColor: theme.palette.background.default }}>
				<Navbar onThemeToggle={toggleTheme} isDarkMode={isDarkMode} />
				<HeroSection />
				<AboutSection />
				<AmenitiesSection />
				<GallerySection />
				<EventsSection />
				<ContactSection />
				<Footer />
			</Box>
		</ThemeProvider>
	);
}

export default function Home() {
	return <ClientContent />;
}
