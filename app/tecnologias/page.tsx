
"use client";

import { useState } from "react";

import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaCard from "@/app/components/TecnologiaCard";
import TecnologiaDetailsCard from "@/app/components/TecnologiaDetailsCard";

export default function Tecnologias() {

    const listaTecnologias = JSON.parse(JSON.stringify(tecnologias));

    const [tecnologiaSelecionada, setTecnologiaSelecionada] = useState<any>(null);

    return (
        <main className="min-h-screen bg-gray-100 p-8">

            <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
                Tecnologias Exploradas
            </h2>

            {tecnologiaSelecionada === null ? (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {listaTecnologias.map((tecnologia: any, i: number) => (

                        <TecnologiaCard
                            key={i}
                            tecnologia={tecnologia}
                            onClick={() => setTecnologiaSelecionada(tecnologia)}
                        />

                    ))}

                </div>

            ) : (

                <TecnologiaDetailsCard
                    tecnologia={tecnologiaSelecionada}
                    fechar={() => setTecnologiaSelecionada(null)}
                />

            )}

        </main>
    );
}
