"use client";

import {
	Box,
	Container,
	Typography,
	Button,
	useTheme,
	useMediaQuery,
} from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export function HeroSection() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
				delayChildren: 0.1,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease: "easeOut" },
		},
	};

	const floatingVariants = {
		animate: {
			y: [0, -20, 0],
			transition: {
				duration: 4,
				repeat: Infinity,
				ease: "easeInOut",
			},
		},
	};

	return (
		<Box
			id="home"
			sx={{
				position: "relative",
				minHeight: "100vh",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				overflow: "hidden",
				mt: 8,
			}}
		>
			{/* Background Image */}
			<Box
				sx={{
					position: "absolute",
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					zIndex: 0,
				}}
			>
				<Image
					src="https://leonia.in/wp-content/uploads/2025/08/weddingfrontpagepic.jpg"
					alt="Hero Background"
					fill
					priority
					style={{
						objectFit: "cover",
					}}
				/>
				<Box
					sx={{
						position: "absolute",
						top: 0,
						left: 0,
						right: 0,
						bottom: 0,
						background: "rgba(0, 0, 0, 0.4)",
					}}
				/>
			</Box>

			{/* Content */}
			<Container
				maxWidth="lg"
				sx={{
					position: "relative",
					zIndex: 1,
					textAlign: "center",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
				>
					<motion.div variants={itemVariants}>
						<Typography
							variant={isMobile ? "h2" : "h1"}
							sx={{
								color: "white",
								fontWeight: 300,
								mb: 2,
								textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
							}}
						>
							Welcome to Leonia
						</Typography>
					</motion.div>

					<motion.div variants={itemVariants}>
						<Typography
							variant={isMobile ? "h5" : "h4"}
							sx={{
								color: theme.palette.secondary.main,
								fontWeight: 300,
								mb: 4,
								textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
							}}
						>
							Luxury Resort Experiences Await
						</Typography>
					</motion.div>

					<motion.div variants={itemVariants}>
						<Typography
							variant="body1"
							sx={{
								color: "rgba(255, 255, 255, 0.9)",
								maxWidth: "600px",
								mx: "auto",
								mb: 4,
								fontSize: isMobile ? "1rem" : "1.1rem",
								textShadow: "0 1px 5px rgba(0, 0, 0, 0.3)",
							}}
						>
							Discover an oasis of elegance and comfort, where every moment is
							crafted to perfection.
						</Typography>
					</motion.div>

					<motion.div variants={itemVariants}>
						<Box
							sx={{
								display: "flex",
								gap: 2,
								justifyContent: "center",
								flexWrap: "wrap",
							}}
						>
							<Button
								variant="contained"
								color="secondary"
								size="large"
								sx={{
									px: 4,
									py: 1.5,
									fontSize: "1rem",
									fontWeight: 500,
								}}
							>
								Book Now
							</Button>
							<Button
								variant="outlined"
								sx={{
									px: 4,
									py: 1.5,
									fontSize: "1rem",
									fontWeight: 500,
									color: "white",
									borderColor: "white",
									"&:hover": {
										borderColor: "secondary.main",
										backgroundColor: "rgba(255, 255, 255, 0.1)",
									},
								}}
							>
								Explore More
							</Button>
						</Box>
					</motion.div>
				</motion.div>
			</Container>

			{/* Scroll Indicator */}
			<motion.div
				variants={floatingVariants}
				animate="animate"
				style={{
					position: "absolute",
					bottom: "30px",
					left: "50%",
					transform: "translateX(-50%)",
					zIndex: 1,
				}}
			>
				<KeyboardArrowDownIcon
					sx={{
						color: "white",
						fontSize: "2rem",
					}}
				/>
			</motion.div>
		</Box>
	);
}
