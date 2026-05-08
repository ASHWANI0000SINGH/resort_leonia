"use client";

import {
	Box,
	Container,
	Typography,
	Card,
	CardContent,
	Grid,
	useTheme,
	useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";
import SpaceBarIcon from "@mui/icons-material/SpaceBar";
import FitnessIcon from "@mui/icons-material/FitnessCenter";
import RestaurantIcon from "@mui/icons-material/Restaurant";
// import SpaIcon from "@mui/icons-material/SelfCare";
import PoolIcon from "@mui/icons-material/Pool";
import ConferenceIcon from "@mui/icons-material/Groups";

export function AmenitiesSection() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const amenities = [
		{
			icon: RestaurantIcon,
			title: "Fine Dining",
			description: "Exquisite culinary experiences with world-class chefs",
		},
		{
			icon: PoolIcon,
			title: "Infinity Pool",
			description: "Olympic-sized swimming pool overlooking natural vistas",
		},
		// {
		// 	icon: SpaIcon,
		// 	title: "Wellness Spa",
		// 	description: "Comprehensive spa services and wellness programs",
		// },
		{
			icon: FitnessIcon,
			title: "Fitness Center",
			description: "State-of-the-art gym equipment and personal training",
		},
		{
			icon: ConferenceIcon,
			title: "Events & Conferences",
			description: "Versatile spaces for meetings, weddings, and celebrations",
		},
		{
			icon: SpaceBarIcon,
			title: "Luxury Suites",
			description:
				"Spacious rooms with premium amenities and personalized service",
		},
	];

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

	return (
		<Box
			id="amenities"
			sx={{
				py: { xs: 6, md: 10 },
				backgroundColor: theme.palette.background.default,
			}}
		>
			<Container maxWidth="lg">
				{/* Section Header */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					style={{ textAlign: "center", marginBottom: "4rem" }}
				>
					<Typography
						variant="overline"
						sx={{
							color: "secondary.main",
							fontSize: "0.85rem",
							letterSpacing: "0.15em",
							fontWeight: 600,
						}}
					>
						Amenities
					</Typography>
					<Typography
						variant={isMobile ? "h3" : "h2"}
						sx={{
							mt: 1,
							fontWeight: 400,
						}}
					>
						World-Class Facilities
					</Typography>
				</motion.div>

				{/* Amenities Grid */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
				>
					<Grid container spacing={3}>
						{amenities.map((amenity, index) => {
							const IconComponent = amenity.icon;
							return (
								<Grid item xs={12} sm={6} md={4} key={index}>
									<motion.div variants={itemVariants}>
										<Card
											sx={{
												height: "100%",
												display: "flex",
												flexDirection: "column",
												transition: "all 0.3s ease",
												cursor: "pointer",
												"&:hover": {
													transform: "translateY(-8px)",
													boxShadow: `0 12px 24px rgba(${
														theme.palette.mode === "light"
															? "27, 94, 63"
															: "77, 184, 120"
													}, 0.15)`,
												},
											}}
										>
											<CardContent sx={{ pb: 0 }}>
												<Box sx={{ mb: 2 }}>
													<IconComponent
														sx={{
															fontSize: "3rem",
															color: "secondary.main",
														}}
													/>
												</Box>
												<Typography
													variant="h5"
													sx={{
														mb: 1,
														fontWeight: 500,
													}}
												>
													{amenity.title}
												</Typography>
												<Typography
													variant="body2"
													color="textSecondary"
													sx={{
														lineHeight: 1.6,
													}}
												>
													{amenity.description}
												</Typography>
											</CardContent>
										</Card>
									</motion.div>
								</Grid>
							);
						})}
					</Grid>
				</motion.div>
			</Container>
		</Box>
	);
}
