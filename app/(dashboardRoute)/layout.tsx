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
  const role = "admin" as "admin" | "driver" | "user";

  return <div>
    {role === "admin" && admin}
    {role === "driver" && driver}
    {role === "user" && user}
  </div>;
}
