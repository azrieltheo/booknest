import type { Book } from "@/types";
import BookCard from "./BookCard";

export default function BookGrid({ books }: { books: Book[] }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((b) => (
                <BookCard key={b.id} book={b} katalog />
            ))}
        </div>
    );
}
