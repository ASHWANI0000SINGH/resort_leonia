"use client";

import {
	Box,
	Container,
	Typography,
	Grid,
	Link,
	useTheme,
	Divider,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { motion } from "framer-motion";

export function Footer() {
	const theme = useTheme();
	const currentYear = new Date().getFullYear();

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.6 },
		},
	};

	const socials = [
		{ icon: FacebookIcon, label: "Facebook", href: "#" },
		{ icon: InstagramIcon, label: "Instagram", href: "#" },
		{ icon: TwitterIcon, label: "Twitter", href: "#" },
		{ icon: LinkedInIcon, label: "LinkedIn", href: "#" },
	];

	return (
		<Box
			component="footer"
			sx={{
				backgroundColor: theme.palette.mode === "light" ? "#1a3a2a" : "#0a0e27",
				color: "white",
				pt: 8,
			}}
		>
			<Container maxWidth="lg">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
				>
					<Grid container spacing={4} sx={{ mb: 6 }}>
						{/* Brand */}
						<Grid item xs={12} sm={6} md={3}>
							<motion.div variants={itemVariants}>
								<Typography
									variant="h6"
									sx={{
										fontWeight: 300,
										fontSize: "1.5rem",
										letterSpacing: "0.05em",
										mb: 2,
										color: theme.palette.secondary.main,
									}}
								>
									LEONIA
								</Typography>
								<Typography
									variant="body2"
									sx={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}
								>
									Premium luxury resort experience with world-class amenities
									and exceptional hospitality.
								</Typography>
							</motion.div>
						</Grid>

						{/* Quick Links */}
						<Grid item xs={12} sm={6} md={3}>
							<motion.div variants={itemVariants}>
								<Typography
									variant="subtitle2"
									sx={{
										fontWeight: 600,
										mb: 2,
										textTransform: "uppercase",
										letterSpacing: "0.1em",
										fontSize: "0.85rem",
									}}
								>
									Quick Links
								</Typography>
								<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
									{["About", "Amenities", "Gallery", "Events", "Contact"].map(
										(link) => (
											<Link
												key={link}
												href={`#${link.toLowerCase()}`}
												sx={{
													color: "rgba(255,255,255,0.7)",
													textDecoration: "none",
													fontSize: "0.95rem",
													transition: "color 0.3s ease",
													"&:hover": {
														color: theme.palette.secondary.main,
													},
												}}
											>
												{link}
											</Link>
										),
									)}
								</Box>
							</motion.div>
						</Grid>

						{/* Services */}
						<Grid item xs={12} sm={6} md={3}>
							<motion.div variants={itemVariants}>
								<Typography
									variant="subtitle2"
									sx={{
										fontWeight: 600,
										mb: 2,
										textTransform: "uppercase",
										letterSpacing: "0.1em",
										fontSize: "0.85rem",
									}}
								>
									Services
								</Typography>
								<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
									{[
										"Accommodations",
										"Dining",
										"Spa & Wellness",
										"Events",
										"Conference",
									].map((service) => (
										<Link
											key={service}
											href="#"
											sx={{
												color: "rgba(255,255,255,0.7)",
												textDecoration: "none",
												fontSize: "0.95rem",
												transition: "color 0.3s ease",
												"&:hover": {
													color: theme.palette.secondary.main,
												},
											}}
										>
											{service}
										</Link>
									))}
								</Box>
							</motion.div>
						</Grid>

						{/* Contact */}
						<Grid item xs={12} sm={6} md={3}>
							<motion.div variants={itemVariants}>
								<Typography
									variant="subtitle2"
									sx={{
										fontWeight: 600,
										mb: 2,
										textTransform: "uppercase",
										letterSpacing: "0.1em",
										fontSize: "0.85rem",
									}}
								>
									Contact
								</Typography>
								<Box
									sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
								>
									<Typography
										variant="body2"
										sx={{ color: "rgba(255,255,255,0.7)" }}
									>
										<strong>Phone:</strong>
										<br />
										+1 (555) 123-4567
									</Typography>
									<Typography
										variant="body2"
										sx={{ color: "rgba(255,255,255,0.7)" }}
									>
										<strong>Email:</strong>
										<br />
										contact@leonia.com
									</Typography>
								</Box>
							</motion.div>
						</Grid>
					</Grid>

					{/* Divider */}
					<Divider sx={{ backgroundColor: "rgba(255,255,255,0.1)", my: 4 }} />

					{/* Bottom Section */}
					<motion.div variants={itemVariants}>
						<Box
							sx={{
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								flexWrap: "wrap",
								gap: 2,
								pb: 4,
							}}
						>
							<Typography
								variant="body2"
								sx={{ color: "rgba(255,255,255,0.6)" }}
							>
								© {currentYear} Leonia Resort. All rights reserved.
							</Typography>

							{/* Social Links */}
							<Box sx={{ display: "flex", gap: 2 }}>
								{socials.map((social) => {
									const IconComponent = social.icon;
									return (
										<Link
											key={social.label}
											href={social.href}
											sx={{
												color: "rgba(255,255,255,0.7)",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												transition: "color 0.3s ease",
												"&:hover": {
													color: theme.palette.secondary.main,
												},
											}}
										>
											<IconComponent />
										</Link>
									);
								})}
							</Box>
						</Box>
					</motion.div>
				</motion.div>
			</Container>
		</Box>
	);
}
