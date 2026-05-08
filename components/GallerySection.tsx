"use client";

import {
	Box,
	Container,
	Typography,
	Grid,
	useTheme,
	useMediaQuery,
	Dialog,
} from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";

export function GallerySection() {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	const [selectedImage, setSelectedImage] = useState<string | null>(null);

	const images = [
		{
			src: "https://leonia.in/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-07-at-11.52.19_4ab598e2.jpg",
			alt: "Gallery 1",
		},
		{
			src: "https://leonia.in/wp-content/uploads/2025/07/IMG_5644-scaled-1.jpg",
			alt: "Gallery 2",
		},
		{
			src: "https://leonia.in/wp-content/uploads/2025/08/BHA_5724-2-Copy.webp",
			alt: "Gallery 3",
		},
		{
			src: "https://leonia.in/wp-content/uploads/2023/10/MG_0032-scaled-1.jpg",
			alt: "Gallery 4",
		},
		{
			src: "https://leonia.in/wp-content/uploads/2025/08/Meeting-Room-III-scaled.webp",
			alt: "Gallery 5",
		},
		{
			src: "https://leonia.in/wp-content/uploads/2025/08/LICEC_Convention-Hall_Leonia-Holistic-Destination-_1_-scaled.webp",
			alt: "Gallery 6",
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

	const imageVariants = {
		hidden: { opacity: 0, scale: 0.95 },
		hover: { scale: 1.05 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: { duration: 0.6 },
		},
	};

	return (
		<Box
			id="gallery"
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
						Gallery
					</Typography>
					<Typography
						variant={isMobile ? "h3" : "h2"}
						sx={{
							mt: 1,
							fontWeight: 400,
						}}
					>
						Visual Journey Through Leonia
					</Typography>
				</motion.div>

				{/* Gallery Grid */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
				>
					<Grid container spacing={2}>
						{images.map((image, index) => (
							<Grid
								item
								xs={12}
								sm={6}
								md={4}
								key={index}
								sx={{
									aspectRatio: index === 0 ? { xs: "1", md: "1.5" } : "1",
								}}
							>
								<motion.div
									variants={imageVariants}
									whileHover="hover"
									style={{
										height: "100%",
									}}
								>
									<Box
										onClick={() => setSelectedImage(image.src)}
										sx={{
											position: "relative",
											width: "100%",
											height: "100%",
											borderRadius: "12px",
											overflow: "hidden",
											cursor: "pointer",
											boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
										}}
									>
										<Image
											src={image.src}
											alt={image.alt}
											fill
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
												backgroundColor: "rgba(0, 0, 0, 0)",
												transition: "backgroundColor 0.3s ease",
												"&:hover": {
													backgroundColor: "rgba(0, 0, 0, 0.3)",
												},
											}}
										/>
									</Box>
								</motion.div>
							</Grid>
						))}
					</Grid>
				</motion.div>
			</Container>

			{/* Lightbox Dialog */}
			<Dialog
				open={!!selectedImage}
				onClose={() => setSelectedImage(null)}
				maxWidth="lg"
				sx={{
					"& .MuiBackdrop-root": {
						backgroundColor: "rgba(0, 0, 0, 0.7)",
					},
				}}
			>
				<Box
					sx={{
						position: "relative",
						width: "90vw",
						maxWidth: "900px",
						aspectRatio: "16/9",
					}}
				>
					<IconButton
						onClick={() => setSelectedImage(null)}
						sx={{
							position: "absolute",
							top: "-40px",
							right: 0,
							color: "white",
							zIndex: 10,
						}}
					>
						<CloseIcon />
					</IconButton>
					{selectedImage && (
						<Image
							src={selectedImage}
							alt="Gallery lightbox"
							fill
							style={{
								objectFit: "contain",
							}}
						/>
					)}
				</Box>
			</Dialog>
		</Box>
	);
}
