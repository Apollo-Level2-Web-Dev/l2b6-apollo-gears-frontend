export default function DashboardLayout({
  admin,
  driver,
  user,
}: Readonly<{
  children: React.ReactNode;
  admin: React.ReactNode;
  driver: React.ReactNode;
  user: React.ReactNode;
}>) {
  return <div>{driver}</div>;
}
