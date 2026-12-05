
"use client";

import { useState, useEffect } from "react";

type Props = {
    title: string;
};

export default function ContadorPersonalizado({ title }: Props) {

    const [likes, setLikes] = useState(0);

    useEffect(() => {

        const valor = localStorage.getItem("likes-" + title);

        if (valor !== null) {
            setLikes(Number(valor));
        }

    }, [title]);

    function adicionarLike() {

        const novoValor = likes + 1;

        setLikes(novoValor);

        localStorage.setItem("likes-" + title, String(novoValor));

    }

    return (
        <button
            onClick={adicionarLike}
            className="bg-blue-500 text-white p-2 rounded"
        >
            ❤️ Likes: {likes}
        </button>
    );

}
