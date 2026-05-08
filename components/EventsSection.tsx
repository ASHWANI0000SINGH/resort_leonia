"use client";

import {
	Box,
	Container,
	Typography,
	Card,
	CardContent,
	CardMedia,
	Grid,
	Button,
	useTheme,
	useMediaQuery,
} from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";
import ChurchIcon from "@mui/icons-material/Wc";
import BusinessIcon from "@mui/icons-material/BusinessCenter";
import GroupsIcon from "@mui/icons-material/Groups";

export function EventsSection() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const events = [
		{
			title: "Weddings & Events",
			description:
				"Create unforgettable memories with our comprehensive wedding and event planning services. From intimate gatherings to grand celebrations.",
			image:
				"https://leonia.in/wp-content/uploads/2025/08/weddingfrontpagepic.jpg",
			icon: ChurchIcon,
		},
		{
			title: "Corporate Events",
			description:
				"Host your business meetings, conferences, and corporate retreats in our state-of-the-art venues with complete support services.",
			image:
				"https://leonia.in/wp-content/uploads/2025/08/Meeting-Room-III-scaled.webp",
			icon: BusinessIcon,
		},
		{
			title: "Social Gatherings",
			description:
				"Perfect venue for family reunions, birthday celebrations, anniversaries, and other special occasions with customizable options.",
			image:
				"https://leonia.in/wp-content/uploads/2025/08/LICEC_Convention-Hall_Leonia-Holistic-Destination-_1_-scaled.webp",
			icon: GroupsIcon,
		},
	];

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
			transition: { duration: 0.6 },
		},
	};

	return (
		<Box
			id="events"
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
						Events
					</Typography>
					<Typography
						variant={isMobile ? "h3" : "h2"}
						sx={{
							mt: 1,
							mb: 2,
							fontWeight: 400,
						}}
					>
						Celebrate Your Special Moments
					</Typography>
					<Typography
						variant="body1"
						sx={{
							color: "text.secondary",
							maxWidth: "600px",
							mx: "auto",
							fontSize: "1.05rem",
						}}
					>
						From intimate gatherings to grand celebrations, our expert team
						ensures every detail is perfect.
					</Typography>
				</motion.div>

				{/* Events Grid */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
				>
					<Grid container spacing={3}>
						{events.map((event, index) => {
							const IconComponent = event.icon;
							return (
								<Grid item xs={12} md={4} key={index}>
									<motion.div variants={itemVariants}>
										<Card
											sx={{
												height: "100%",
												display: "flex",
												flexDirection: "column",
												transition: "all 0.3s ease",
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
											<Box
												sx={{
													position: "relative",
													width: "100%",
													pt: "66.66%",
													overflow: "hidden",
													backgroundColor: theme.palette.action.hover,
												}}
											>
												<Image
													src={event.image}
													alt={event.title}
													fill
													style={{
														objectFit: "cover",
														position: "absolute",
														top: 0,
														left: 0,
													}}
												/>
											</Box>
											<CardContent sx={{ flexGrow: 1 }}>
												<Box sx={{ mb: 2 }}>
													<IconComponent
														sx={{
															fontSize: "2.5rem",
															color: "secondary.main",
														}}
													/>
												</Box>
												<Typography
													variant="h5"
													sx={{ mb: 1, fontWeight: 500 }}
												>
													{event.title}
												</Typography>
												<Typography
													variant="body2"
													color="textSecondary"
													sx={{
														mb: 2,
														lineHeight: 1.6,
													}}
												>
													{event.description}
												</Typography>
												<Button
													color="secondary"
													sx={{
														textTransform: "none",
														fontSize: "0.95rem",
														fontWeight: 500,
														p: 0,
														"&:hover": {
															textDecoration: "underline",
														},
													}}
												>
													Learn More →
												</Button>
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
