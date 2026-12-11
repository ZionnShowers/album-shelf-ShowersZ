"use client";

import { FormEvent, useState } from "react";

interface SearchFormProps {
    search: string;
    setSearch: (value: string) => void;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const GenreFilter = ({ search, setSearch, onSubmit}: SearchFormProps) => {

    return (

        <div className="flex justify-evenly mb-5">
            <form onSubmit={onSubmit} className="border rounded-full py-1 px-5 bg-yellow-200 hover:bg-yellow-500">
                <button type="submit" onClick={()=> {
                    setSearch("")
                    console.log("All")
                }}>All</button>
            </form>
            <form onSubmit={onSubmit} className="border rounded-full py-1 px-5 bg-red-200 hover:bg-red-400">
                <button type="submit" onClick={()=> {
                    setSearch("Rock")
                    console.log("Rock")
                }}>Rock</button>
            </form>
            <form onSubmit={onSubmit} className="border rounded-full py-1 px-5 bg-green-200 hover:bg-green-500">
                <button type="submit" onClick={()=> {
                    setSearch("Funk")
                    console.log("Funk")
                }}>Funk</button>
            </form>
            <form onSubmit={onSubmit} className="border rounded-full py-1 px-5 bg-blue-200 hover:bg-blue-400">
                <button type="submit" onClick={()=> {
                    setSearch("Jazz")
                    console.log("Jazz")
                }}>Jazz</button>
            </form>
        </div>

    )
}

export default GenreFilter