import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Ebaad Raheem | Researching Reliable LLM Agents",
  description:
    "Final-year Computer Science undergraduate at the University of the Punjab researching the reliability of LLM agents: agent memory, reasoning faithfulness under misleading context and quantization, and failure prediction for multi-agent systems.",
  keywords: [
    "LLM agents",
    "agent memory",
    "reasoning faithfulness",
    "quantization",
    "multi-agent systems",
    "NLP research",
  ],
  openGraph: {
    title: "Ebaad Raheem | Researching Reliable LLM Agents",
    description:
      "Research on LLM-agent reliability: memory, faithfulness under misleading context and quantization, and failure prediction.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
