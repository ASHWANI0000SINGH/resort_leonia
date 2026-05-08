"use client";

import {
	AppBar,
	Toolbar,
	Box,
	Button,
	IconButton,
	Drawer,
	List,
	ListItem,
	ListItemButton,
	ListItemText,
	useTheme,
	useMediaQuery,
	Container,
} from "@mui/material";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { motion } from "framer-motion";

interface NavbarProps {
	onThemeToggle: () => void;
	isDarkMode: boolean;
}

export function Navbar({ onThemeToggle, isDarkMode }: NavbarProps) {
	const [mobileOpen, setMobileOpen] = useState(false);
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const navItems = [
		"Home",
		"About",
		"Amenities",
		"Gallery",
		"Events",
		"Contact",
	];

	const handleNavClick = (item: string) => {
		const id = item.toLowerCase();
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
		setMobileOpen(false);
	};

	return (
		<AppBar
			position="fixed"
			sx={{
				background: isDarkMode
					? "rgba(10, 14, 39, 0.95)"
					: "rgba(255, 255, 255, 0.95)",
				backdropFilter: "blur(10px)",
				boxShadow: "0 2px 12px rgba(0, 0, 0, 0.1)",
			}}
		>
			<Container maxWidth="lg">
				<Toolbar
					disableGutters
					sx={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						py: 1,
					}}
				>
					{/* Logo */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
					>
						<Box
							sx={{
								fontSize: "1.5rem",
								fontWeight: 300,
								color: "primary.main",
								letterSpacing: "0.05em",
							}}
						>
							LEONIA
						</Box>
					</motion.div>

					{/* Desktop Navigation */}
					{!isMobile && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.1 }}
							style={{ display: "flex", gap: "2rem", alignItems: "center" }}
						>
							<Box sx={{ display: "flex", gap: "2rem" }}>
								{navItems.map((item) => (
									<Button
										key={item}
										onClick={() => handleNavClick(item)}
										sx={{
											color: "text.primary",
											fontSize: "0.95rem",
											fontWeight: 500,
											position: "relative",
											"&::after": {
												content: '""',
												position: "absolute",
												width: "0",
												height: "2px",
												bottom: "-4px",
												left: "0",
												backgroundColor: "secondary.main",
												transition: "width 0.3s ease",
											},
											"&:hover::after": {
												width: "100%",
											},
										}}
									>
										{item}
									</Button>
								))}
							</Box>

							<IconButton
								onClick={onThemeToggle}
								sx={{
									color: "text.primary",
									ml: 2,
								}}
							>
								{isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
							</IconButton>
						</motion.div>
					)}

					{/* Mobile Menu Button */}
					{isMobile && (
						<Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
							<IconButton
								onClick={onThemeToggle}
								sx={{ color: "text.primary" }}
							>
								{isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
							</IconButton>
							<IconButton
								onClick={() => setMobileOpen(true)}
								sx={{ color: "text.primary" }}
							>
								<MenuIcon />
							</IconButton>
						</Box>
					)}
				</Toolbar>
			</Container>

			{/* Mobile Drawer */}
			<Drawer
				anchor="right"
				open={mobileOpen}
				onClose={() => setMobileOpen(false)}
				sx={{
					"& .MuiDrawer-paper": {
						width: "80%",
						maxWidth: "300px",
					},
				}}
			>
				<Box
					sx={{
						display: "flex",
						justifyContent: "flex-end",
						p: 2,
					}}
				>
					<IconButton onClick={() => setMobileOpen(false)}>
						<CloseIcon />
					</IconButton>
				</Box>
				<List>
					{navItems.map((item) => (
						<ListItem key={item} disablePadding>
							<ListItemButton
								onClick={() => handleNavClick(item)}
								sx={{
									py: 2,
									px: 3,
									"&:hover": {
										backgroundColor: "action.hover",
									},
								}}
							>
								<ListItemText
									primary={item}
									primaryTypographyProps={{
										fontSize: "1rem",
										fontWeight: 500,
									}}
								/>
							</ListItemButton>
						</ListItem>
					))}
				</List>
			</Drawer>
		</AppBar>
	);
}
