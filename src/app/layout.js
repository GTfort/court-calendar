import "./globals.css";
import Meta from "@components/Meta";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Meta />
      </head>
      <body>{children}</body>
    </html>
  );
}
