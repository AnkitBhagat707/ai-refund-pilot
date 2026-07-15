import { ReactNode } from "react";

type MainLayoutProps = {
  children: ReactNode;
};

export default function MainLayout({
  children,
}: MainLayoutProps) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl flex-col px-6 py-6">
      {children}
    </main>
  );
}