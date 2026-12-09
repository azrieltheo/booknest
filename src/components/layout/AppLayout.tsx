import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import { NotesProvider } from "@/hooks/useNotes";
import { ShelfProvider } from "@/hooks/useShelf";
import { ambilPengguna, keluar } from "@/lib/auth";

function subscribeToStorage(onChange: () => void) {
    window.addEventListener("storage", onChange);
    return () => window.removeEventListener("storage", onChange);
}

const getAuthSnapshot = () => Boolean(ambilPengguna());
const getServerAuthSnapshot = () => null;

export default function AppLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const halamanLogin = router.pathname === "/login";
    const sudahMasuk = useSyncExternalStore(
        subscribeToStorage,
        getAuthSnapshot,
        getServerAuthSnapshot,
    );

    useEffect(() => {
        if (!halamanLogin && sudahMasuk === false) {
            router.replace("/login");
        }
    }, [halamanLogin, router, sudahMasuk]);

    function logout() {
        keluar();
        router.push("/login");
    }

    if (halamanLogin) return <>{children}</>;
    if (!sudahMasuk) return null;

    return (
        <div className="min-h-screen">
            <Sidebar />

            <div className="md:pl-20 xl:pl-60">
                <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-white px-4 md:justify-end md:px-8">
                    <Link href="/" className="text-lg font-bold text-brand md:hidden">
                        BookNest
                    </Link>
                    <button
                        type="button"
                        onClick={logout}
                        className="min-h-11 rounded-lg px-3 text-sm font-semibold text-brand hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
                    >
                        Keluar
                    </button>
                </header>

                <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 md:px-8 md:pb-10">
                    <ShelfProvider>
                        <NotesProvider>{children}</NotesProvider>
                    </ShelfProvider>
                </main>
            </div>

            <BottomNav />
        </div>
    );
}
