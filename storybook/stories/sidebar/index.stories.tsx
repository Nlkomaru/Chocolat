import type { Meta, StoryObj } from "@storybook/react";
import {
    Outlet,
    RouterProvider,
    createMemoryHistory,
    createRootRoute,
    createRoute,
    createRouter,
} from "@tanstack/react-router";
import { Sidebar } from "@/components/sidebar";

// TanStack Router用のモックルーター作成
const createMockRouter = (initialPath = "/") => {
    // rootRouteにSidebarを含むレイアウトを定義
    const rootRoute = createRootRoute({
        component: () => (
            <div style={{ height: "100vh", display: "flex" }}>
                <Sidebar />
                <Outlet />
            </div>
        ),
    });

    const indexRoute = createRoute({
        getParentRoute: () => rootRoute,
        path: "/",
        component: () => null,
    });

    const routes = [
        createRoute({
            getParentRoute: () => rootRoute,
            path: "/recipes",
            component: () => null,
        }),
        createRoute({
            getParentRoute: () => rootRoute,
            path: "/favorites",
            component: () => null,
        }),
        createRoute({
            getParentRoute: () => rootRoute,
            path: "/settings",
            component: () => null,
        }),
        createRoute({
            getParentRoute: () => rootRoute,
            path: "/chocolate/bonbon-de-chocolat",
            component: () => null,
        }),
    ];

    const routeTree = rootRoute.addChildren([indexRoute, ...routes]);
    const memoryHistory = createMemoryHistory({ initialEntries: [initialPath] });

    return createRouter({
        routeTree,
        history: memoryHistory,
    });
};

const meta: Meta<typeof Sidebar> = {
    title: "Components/Sidebar",
    component: Sidebar,
    tags: ["autodocs"],
    parameters: {
        layout: "fullscreen",
    },
    decorators: [
        (Story, context) => {
            // @ts-expect-error - initialPath is a custom arg
            const initialPath = context.args.initialPath || "/";
            const router = createMockRouter(initialPath);
            return <RouterProvider router={router} />;
        },
    ],
};

export default meta;

type Story = StoryObj<typeof meta>;

// デフォルト表示
export const Default: Story = {
    args: {},
};

// ホームがアクティブ
export const HomeActive: Story = {
    args: {
        // @ts-expect-error - initialPath is a custom arg
        initialPath: "/",
    },
};

// レシピがアクティブ
export const RecipesActive: Story = {
    args: {
        // @ts-expect-error - initialPath is a custom arg
        initialPath: "/recipes",
    },
};

// お気に入りがアクティブ
export const FavoritesActive: Story = {
    args: {
        // @ts-expect-error - initialPath is a custom arg
        initialPath: "/favorites",
    },
};

// Bonbon de chocolatがアクティブ
export const BonbonDeChocolatActive: Story = {
    args: {
        // @ts-expect-error - initialPath is a custom arg
        initialPath: "/chocolate/bonbon-de-chocolat",
    },
};

// 設定がアクティブ
export const SettingsActive: Story = {
    args: {
        // @ts-expect-error - initialPath is a custom arg
        initialPath: "/settings",
    },
};
