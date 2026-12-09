import Link from "next/link";
import type { Book } from "@/types";

export default function BookCard({ book, katalog = false }: { book: Book; katalog?: boolean }) {
    return (
        <Link
            href={{ pathname: "/buku", query: { id: book.id } }}
            className={`flex min-w-0 items-center gap-4 border border-line bg-white transition hover:border-brand focus-visible:outline-2 focus-visible:outline-brand ${katalog ? "min-h-33 rounded-2xl p-4 hover:shadow-sm" : "rounded-xl p-3"}`}
        >
            <div
                aria-hidden="true"
                style={{ backgroundColor: book.cover }}
                className={`flex shrink-0 items-center justify-center font-bold text-white ${katalog ? "h-24 w-16 rounded-lg text-2xl shadow-[inset_4px_0_0_#0002]" : "h-20 w-14 rounded-md text-xl"}`}
            >
                {book.title.charAt(0)}
            </div>
            <div className="min-w-0">
                <h3 className={`font-semibold ${katalog ? "break-words leading-5" : "truncate"}`}>{book.title}</h3>
                <p className={`text-sm text-muted ${katalog ? "mt-1 break-words" : "truncate"}`}>{book.author}</p>
                <p className={`text-xs text-muted ${katalog ? "mt-2" : "mt-1"}`}>
                    {book.genre} <span aria-hidden="true">•</span>{" "}
                    <span className={katalog ? "whitespace-nowrap text-brand-dark" : undefined}>★ {book.rating}</span>
                </p>
            </div>
        </Link>
    );
}
