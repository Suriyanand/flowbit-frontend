import "./globals.css";
import Link from "next/link";
import { Home, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Flowbit Dashboard",
  description: "AI-powered analytics dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Chat with Data", href: "/chat-with-data", icon: MessageSquare },
  ];

  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-white p-4 shadow-sm">
          <h1 className="text-lg font-semibold mb-6">Flowbit</h1>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 rounded-lg px-3 py-2 transition"
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Page Content */}
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  );
}
