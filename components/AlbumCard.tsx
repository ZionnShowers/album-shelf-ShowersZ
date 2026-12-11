import Image from "next/image";

interface AlbumCardProps {
    title: string;
    artist: string;
    genre: string;
}

const AlbumCard = ({ title, artist, genre }: AlbumCardProps) => {
    return (
        <li className="flex items-center gap-3 rounded-sm border border-zinc-200 bg-white px-4 py-3">
            {/* <Image
                src="/blobmon.png"
                alt="The best Digimon ever."
                width={96}
                height={96}
                className="h-10 w-10 rounded-sm"

            /> */}
            <span className="font-medium text-zinc-900">{title}</span>
            <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">
                {artist}
            </span>
            <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">
                {genre}
            </span>
        </li>
    )
}

export default AlbumCard