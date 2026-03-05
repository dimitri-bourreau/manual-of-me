import { MainLayout } from "@/components/layout/main-layout";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}
