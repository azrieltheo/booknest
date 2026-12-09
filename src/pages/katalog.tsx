import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import BookGrid from "@/components/book/BookGrid";
import { useDebounce } from "@/hooks/useDebounce";
import { books } from "@/data/books";

const daftarGenre = Array.from(new Set(books.map((b) => b.genre)));

export default function Katalog() {
    const [kataKunci, setKataKunci] = useState("");
    const [genre, setGenre] = useState("");
    const q = useDebounce(kataKunci, 300).trim().toLowerCase();

    const hasil = books.filter((b) => {
        const cocokGenre = genre === "" || b.genre === genre;
        const cocokKata =
            b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
        return cocokGenre && cocokKata;
    });

    function reset() {
        setKataKunci("");
        setGenre("");
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Katalog Buku</h1>
                <p className="mt-2 text-sm text-muted">
                    Temukan buku berdasarkan judul, penulis, atau kategori.
                </p>
            </div>

            <div
                role="group"
                aria-label="Pencarian dan filter buku"
                className="grid gap-4 rounded-2xl border border-line bg-white p-4 sm:grid-cols-[minmax(0,1fr)_16rem] sm:p-5"
            >
                <Input
                    label="Cari buku"
                    type="search"
                    placeholder="Contoh: Laskar Pelangi"
                    value={kataKunci}
                    className="w-full placeholder:text-muted"
                    onChange={(e) => setKataKunci(e.target.value)}
                />

                <label className="flex min-w-0 flex-col gap-1.5 text-sm font-medium">
                    Kategori
                    <select
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        className="min-h-11 w-full rounded-lg border border-line bg-white px-3 text-sm font-normal focus-visible:outline-2 focus-visible:outline-brand"
                    >
                        <option value="">Semua kategori</option>
                        {daftarGenre.map((g) => <option key={g}>{g}</option>)}
                    </select>
                </label>
            </div>

            <section aria-labelledby="daftar-buku">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h2 id="daftar-buku" className="text-lg font-semibold">Daftar Buku</h2>
                    <p role="status" className="rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-dark">
                        {hasil.length} buku ditemukan
                    </p>
                </div>

                {hasil.length === 0 ? (
                    <EmptyState
                        title="Buku tidak ditemukan"
                        message="Coba kata kunci lain atau hapus filter kategori."
                        action={<Button onClick={reset}>Reset pencarian</Button>}
                    />
                ) : (
                    <BookGrid books={hasil} />
                )}
            </section>
        </div>
    );
}
