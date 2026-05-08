import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
	title: "Leonia - Premium Resort",
	description:
		"Experience luxury and comfort at Leonia, a premier resort destination with world-class amenities and exceptional hospitality.",
	keywords: "resort, luxury, hospitality, events, weddings, accommodation",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<head>
				<link
					rel="stylesheet"
					href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"
				/>
			</head>
			<body style={{ margin: 0, padding: 0 }}>{children}</body>
		</html>
	);
}
