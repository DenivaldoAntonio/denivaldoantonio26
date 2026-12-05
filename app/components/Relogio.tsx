
"use client";

import { useState, useEffect } from "react";

export default function Relogio() {

    const [hora, setHora] = useState("");

    useEffect(() => {

        const intervalo = setInterval(() => {
            setHora(new Date().toLocaleTimeString("pt-PT"));
        }, 1000);

        setHora(new Date().toLocaleTimeString("pt-PT"));

        return () => clearInterval(intervalo);

    }, []);

    return (
        <p>
            {hora}
        </p>
    );

}
