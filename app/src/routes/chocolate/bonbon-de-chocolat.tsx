import { createFileRoute } from "@tanstack/react-router";
import { Cookie } from "lucide-react";

export const Route = createFileRoute("/chocolate/bonbon-de-chocolat")({
    component: BonbonDeChocolat,
});

function BonbonDeChocolat() {
    return (
        <div className="min-h-screen bg-[var(--red-1)] p-8">
            <div className="max-w-4xl mx-auto">
                {/* ヘッダー */}
                <div className="flex items-center gap-4 mb-8">
                    <Cookie className="w-12 h-12 text-[var(--red-9)]" />
                    <div>
                        <h1 className="text-3xl font-bold text-[var(--red-12)]">
                            Bonbon de chocolat
                        </h1>
                        <p className="text-[var(--muted-foreground)]">
                            ボンボンショコラのレシピ
                        </p>
                    </div>
                </div>

                {/* コンテンツ（空） */}
                <div className="bg-[var(--red-2)] border border-[var(--red-6)] rounded-xl p-8 text-center">
                    <p className="text-[var(--muted-foreground)]">
                        コンテンツは準備中です
                    </p>
                </div>
            </div>
        </div>
    );
}
