import GenreFilter from "@/components/GenreFilter";
import AlbumList from "@/components/AlbumList";
import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold flex justify-center">Albums</h1>
      <AlbumList />
    </main>
  );
}