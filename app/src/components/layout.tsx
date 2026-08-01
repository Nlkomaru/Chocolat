export default function Layout({ children }: { children: React.ReactNode }) {
    return <main className="mx-auto max-w-md min-h-screen bg-secondary">{children}</main>;
}
