import { Link } from "@tanstack/react-router";
import {
    Book,
    ChevronDown,
    ChevronRight,
    Cookie,
    ExternalLink,
    Heart,
    Home,
    Settings,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// サイドバーの幅（レイアウトと共有するため定数化）
export const SIDEBAR_WIDTH = "320px";

export interface SidebarProps {
    className?: string;
}

interface NavItemProps {
    to: string;
    icon?: React.ReactNode;
    label: string;
}

// ナビゲーションアイテムコンポーネント
const NavItem = ({ to, icon, label }: NavItemProps) => (
    <Link
        to={to}
        className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md text-sm",
            "text-[var(--sidebar-foreground)] hover:bg-[var(--sidebar-accent)]",
            "data-[active=true]:hover:bg-[var(--red-9)]",
            "transition-colors"
        )}
        activeProps={{
            className: cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm",
                "bg-[var(--sidebar-primary)] text-[var(--sidebar-primary-foreground)] ",
                "transition-colors"
            ),
            "data-active": "true",
        }}
    >
        {icon ?? null}
        <span className="font-medium">{label}</span>
    </Link>
);

interface NavGroupProps {
    icon?: React.ReactNode;
    label: string;
    expanded: boolean;
    onToggle: () => void;
    children: React.ReactNode;
}

// ナビゲーショングループコンポーネント
const NavGroup = ({ icon, label, expanded, onToggle, children }: NavGroupProps) => (
    <div className="space-y-1">
        <button
            type="button"
            onClick={onToggle}
            className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-md text-sm",
                "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--sidebar-accent))]",
                "transition-colors"
            )}
        >
            <div className="flex items-center gap-3">
                {icon}
                <span className="font-medium">{label}</span>
            </div>
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
        {expanded && <div className="ml-4 space-y-1">{children}</div>}
    </div>
);

interface FooterLinkProps {
    href: string;
    label: string;
    external?: boolean;
}

// フッターリンクコンポーネント
const FooterLink = ({ href, label, external = false }: FooterLinkProps) => (
    <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={cn(
            "flex items-center gap-2 text-sm",
            "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--sidebar-foreground))]",
            "transition-colors"
        )}
    >
        {label}
        {external && <ExternalLink size={14} />}
    </a>
);

export const Sidebar = ({ className }: SidebarProps) => {
    const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
        chocolate: true,
    });

    const toggleGroup = (key: string) => {
        setExpandedGroups((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    return (
        <aside
            className={cn(
                "w-[320px] h-screen flex flex-col justify-between",
                "bg-[var(--sidebar-background)] text-[var(--sidebar-foreground)]",
                "border-r border-[var(--sidebar-border)]",
                className
            )}
        >
            {/* タイトル部分 */}
            <div className="w-full p-6 flex items-center justify-center border-b border-[var(--sidebar-border)]">
                <Link to="/" className="flex flex-col items-center gap-2">
                    <h1 className="text-2xl font-bold flex items-center gap-2 text-[var(--red-12)]">
                        <Cookie className="h-8 w-8 text-[var(--red-9)]" />
                        Chocolat
                    </h1>
                    <span className="text-sm text-[var(--muted-foreground)] text-center">
                        お菓子作りのおともに
                    </span>
                </Link>
            </div>

            {/* ナビゲーション部分 */}
            <nav className="flex-1 p-4 overflow-y-auto space-y-2">
                <NavItem to="/" icon={<Home size={20} />} label="ホーム" />
                <NavItem to="/recipes" icon={<Book size={20} />} label="レシピ" />
                <NavItem to="/favorites" icon={<Heart size={20} />} label="お気に入り" />

                {/* Chocolateグループ */}
                <NavGroup
                    label="Chocolate"
                    expanded={expandedGroups.chocolate ?? false}
                    onToggle={() => toggleGroup("chocolate")}
                >
                    <NavItem
                        to="/chocolate/bonbon-de-chocolat"
                        label="Bonbon de chocolat"
                    />
                </NavGroup>

                <NavItem to="/settings" icon={<Settings size={20} />} label="設定" />
            </nav>

            {/* フッター部分 */}
            <div className="p-6 border-t border-[var(--sidebar-border)] space-y-3">
                <div className="space-y-2">
                    <FooterLink
                        href="https://github.com/nlkomaru/Chocolat"
                        label="GitHub"
                        external
                    />
                </div>
                <div className="pt-3 text-xs text-[var(--muted-foreground)]">
                    <span>Made with ❤️</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
