export const metadata = {
  title: "Test Next-Axios",
  description: "Projeto Next.js com Axios",
};

import "./globals.css";

export default function RootLayout({ children }: any) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}