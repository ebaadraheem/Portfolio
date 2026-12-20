export const metadata = {
  title: "Admin | Ebaad Raheem",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="bg-paper-alt text-ink min-h-screen">{children}</div>;
}
