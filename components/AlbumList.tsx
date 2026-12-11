"use client";

import { Albums } from "@/lib/album";
import { Album } from "@/types/album";
import Image from "next/image"
import AlbumCard from "./AlbumCard";
import GenreFilter from "@/components/GenreFilter";
import { FormEvent, useEffect, useState } from "react";


const AlbumList = () => {
    const [albums, setAlbums] = useState<Album[]>([])
    const [query, setQuery] = useState("");
    const [genre, setGenre] = useState(""); //Look at Game Night to find out how to make buttons that change the genre value ((AFTERWARDS, find out how to filter))
    const [search, setSearch] = useState("");

    useEffect(() => {
        setAlbums(Albums)
    }, [])


    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setQuery(search);
    }

    const matches = albums.filter((album) =>
        album.genre.includes(query.trim())
    );

    if (Albums.length === 0) {
        return <p className="text-zinc-500"> No Albums came back</p>
    }

    return (
        <div>
            <GenreFilter search={search} setSearch={setSearch} onSubmit={handleSubmit}/>
            <p>{matches.length} albums out of {albums.length}</p>
            <ul className="space-y-2">
                {matches.map((album) => (
                    <AlbumCard key={album.title} title={album.title} artist={album.artist} genre={album.genre} />
                ))}
            </ul>
        </div>
    )
};

export default AlbumList