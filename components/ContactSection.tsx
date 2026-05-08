"use client";

import {
	Box,
	Container,
	Typography,
	TextField,
	Button,
	Grid,
	Card,
	useTheme,
	useMediaQuery,
	Alert,
} from "@mui/material";
import { motion } from "framer-motion";
import { useState } from "react";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export function ContactSection() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		message: "",
	});
	const [submitted, setSubmitted] = useState(false);

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// In a real app, you would send this to a backend
		console.log("Form submitted:", formData);
		setSubmitted(true);
		setFormData({ name: "", email: "", phone: "", message: "" });
		setTimeout(() => setSubmitted(false), 5000);
	};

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

	const contactInfo = [
		{
			icon: PhoneIcon,
			title: "Phone",
			detail: "+1 (555) 123-4567",
		},
		// {
		// 	icon: EmailIcon,
		// 	title: "Email",
		// 	detail: "contact@leonia.com",
		// },
		{
			icon: LocationOnIcon,
			title: "Location",
			detail: "Luxury Valley, Hospitality District",
		},
	];

	return (
		<Box
			id="contact"
			sx={{
				py: { xs: 6, md: 10 },
				backgroundColor: theme.palette.background.paper,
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
						Contact
					</Typography>
					<Typography
						variant={isMobile ? "h3" : "h2"}
						sx={{
							mt: 1,
							fontWeight: 400,
						}}
					>
						Get in Touch With Us
					</Typography>
				</motion.div>

				<Grid container spacing={4}>
					{/* Contact Information */}
					<Grid item xs={12} md={4}>
						<motion.div
							variants={containerVariants}
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true, amount: 0.2 }}
						>
							<Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
								{contactInfo.map((info, index) => {
									const IconComponent = info.icon;
									return (
										<motion.div key={index} variants={itemVariants}>
											<Card
												sx={{
													p: 3,
													textAlign: "center",
													backgroundColor:
														theme.palette.mode === "light"
															? "rgba(27, 94, 63, 0.05)"
															: "rgba(77, 184, 120, 0.05)",
													border: "none",
													boxShadow: "none",
												}}
											>
												<IconComponent
													sx={{
														fontSize: "2.5rem",
														color: "secondary.main",
														mb: 1,
													}}
												/>
												<Typography variant="h6" sx={{ mb: 1 }}>
													{info.title}
												</Typography>
												<Typography
													variant="body2"
													color="textSecondary"
													sx={{
														fontSize: "0.95rem",
													}}
												>
													{info.detail}
												</Typography>
											</Card>
										</motion.div>
									);
								})}
							</Box>
						</motion.div>
					</Grid>

					{/* Contact Form */}
					<Grid item xs={12} md={8}>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.2 }}
							viewport={{ once: true }}
						>
							<Box
								component="form"
								onSubmit={handleSubmit}
								sx={{
									display: "flex",
									flexDirection: "column",
									gap: 2.5,
								}}
							>
								{submitted && (
									<Alert severity="success">
										Thank you for your message! We'll get back to you soon.
									</Alert>
								)}

								<Grid container spacing={2}>
									<Grid item xs={12}>
										<TextField
											fullWidth
											label="Your Name"
											name="name"
											value={formData.name}
											onChange={handleInputChange}
											required
											variant="outlined"
										/>
									</Grid>
									<Grid item xs={12} sm={6}>
										<TextField
											fullWidth
											label="Email"
											name="email"
											type="email"
											value={formData.email}
											onChange={handleInputChange}
											required
											variant="outlined"
										/>
									</Grid>
									<Grid item xs={12} sm={6}>
										<TextField
											fullWidth
											label="Phone"
											name="phone"
											value={formData.phone}
											onChange={handleInputChange}
											variant="outlined"
										/>
									</Grid>
									<Grid item xs={12}>
										<TextField
											fullWidth
											label="Message"
											name="message"
											value={formData.message}
											onChange={handleInputChange}
											required
											multiline
											rows={5}
											variant="outlined"
										/>
									</Grid>
								</Grid>

								<Button
									type="submit"
									variant="contained"
									color="secondary"
									size="large"
									sx={{
										alignSelf: "flex-start",
										px: 4,
										py: 1.5,
									}}
								>
									Send Message
								</Button>
							</Box>
						</motion.div>
					</Grid>
				</Grid>
			</Container>
		</Box>
	);
}
