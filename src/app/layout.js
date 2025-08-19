import "./globals.css";
import Meta from "@components/Meta.jsx";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <head><Meta /></head> */}
      <body>{children}</body>
    </html>
  );
}
