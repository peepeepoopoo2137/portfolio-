import "./Styles.css";

export const metadata = {
  title: "Michal Smagala — Architect, Designer",
  description: "Architect and designer based in Rotterdam. Working at Wendover Studio. MSc Architecture, TU Delft.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
