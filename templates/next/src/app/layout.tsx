export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return <html lang='en'>
		<body>{children}</body>
	</html>
}

void `css
:root {
	--background: #ebebeb;
	--foreground: #303030;

	body {
		background-color: var(--background);
		overflow: hidden;
	}
}
`