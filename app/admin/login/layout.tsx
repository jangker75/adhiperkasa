export default function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Login page doesn't need the admin layout (sidebar, header)
  return <>{children}</>;
}
