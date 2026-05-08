"use client";

import {
	Box,
	Container,
	Typography,
	Grid,
	useTheme,
	useMediaQuery,
} from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";

export function AboutSection() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8 },
		},
	};

	const imageVariants = {
		hidden: { opacity: 0, scale: 0.95 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: { duration: 0.8 },
		},
	};

	return (
		<Box
			id="about"
			sx={{
				py: { xs: 6, md: 10 },
				backgroundColor: theme.palette.background.paper,
			}}
		>
			<Container maxWidth="lg">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.3 }}
				>
					<Grid container spacing={4} alignItems="center">
						{/* Image */}
						<Grid item xs={12} md={6}>
							<motion.div variants={imageVariants}>
								<Box
									sx={{
										position: "relative",
										aspectRatio: "1",
										borderRadius: "12px",
										overflow: "hidden",
										boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
									}}
								>
									<Image
										src="https://leonia.in/wp-content/uploads/2025/08/LICEC_Convention-Hall_Leonia-Holistic-Destination-_1_-scaled.webp"
										alt="About Leonia"
										fill
										style={{
											objectFit: "cover",
										}}
									/>
								</Box>
							</motion.div>
						</Grid>

						{/* Content */}
						<Grid item xs={12} md={6}>
							<motion.div variants={itemVariants}>
								<Typography
									variant="overline"
									sx={{
										color: "secondary.main",
										fontSize: "0.85rem",
										letterSpacing: "0.15em",
										fontWeight: 600,
									}}
								>
									About Us
								</Typography>
							</motion.div>

							<motion.div variants={itemVariants}>
								<Typography
									variant={isMobile ? "h3" : "h2"}
									sx={{
										mt: 1,
										mb: 2,
										fontWeight: 400,
									}}
								>
									Experience Luxury Redefined
								</Typography>
							</motion.div>

							<motion.div variants={itemVariants}>
								<Typography
									variant="body1"
									sx={{
										color: "text.secondary",
										mb: 3,
										lineHeight: 1.8,
										fontSize: "1.05rem",
									}}
								>
									Leonia stands as a beacon of hospitality excellence, nestled
									in one of the most enchanting locations. Our commitment to
									luxury, combined with warm hospitality, creates an
									unforgettable experience for every guest.
								</Typography>
							</motion.div>

							<motion.div variants={itemVariants}>
								<Typography
									variant="body1"
									sx={{
										color: "text.secondary",
										mb: 3,
										lineHeight: 1.8,
										fontSize: "1.05rem",
									}}
								>
									From our elegantly appointed rooms to our world-class
									amenities, every detail is carefully curated to provide you
									with the perfect escape from the everyday. Whether you're
									seeking a romantic retreat, a family vacation, or a corporate
									event, Leonia delivers excellence.
								</Typography>
							</motion.div>

							<motion.div variants={itemVariants}>
								<Box
									sx={{
										display: "grid",
										gridTemplateColumns: "repeat(2, 1fr)",
										gap: 2,
										mt: 4,
									}}
								>
									{[
										{ number: "500+", label: "Happy Guests" },
										{ number: "15+", label: "Years of Excellence" },
										{ number: "50+", label: "Luxury Rooms" },
										{ number: "100%", label: "Guest Satisfaction" },
									].map((stat) => (
										<Box key={stat.label}>
											<Typography
												variant="h4"
												sx={{
													color: "primary.main",
													fontWeight: 300,
												}}
											>
												{stat.number}
											</Typography>
											<Typography
												variant="body2"
												sx={{
													color: "text.secondary",
													mt: 0.5,
												}}
											>
												{stat.label}
											</Typography>
										</Box>
									))}
								</Box>
							</motion.div>
						</Grid>
					</Grid>
				</motion.div>
			</Container>
		</Box>
	);
}
