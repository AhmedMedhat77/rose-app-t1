export default function DashboardLayout({
  children,
}: LayoutProps<"/[locale]/dashboard">) {
  return (
    <div className="flex-1">
      <h1>Sidebar</h1>
      <section className="flex-1">
        <h2>Navbar</h2>
        {children}
      </section>
    </div>
  );
}
