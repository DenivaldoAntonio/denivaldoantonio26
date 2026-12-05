
"use client";

import { useState, useEffect } from 'react';

export default function Contador() {

    // A. Gestão de Estados

    const [contador, setContador] = useState(0);
    const [historico, setHistorico] = useState<number[]>([]);


    let cor = 'red';

    if (contador >= 4 && contador <= 7) {
        cor = 'orange';
    }

    if (contador >= 8 && contador <= 10) {
        cor = 'green';
    }



    function guardarDados(valor: number, lista: number[]) {
        localStorage.setItem('contador', valor.toString());
        localStorage.setItem('historico', JSON.stringify(lista));
    }



    function incrementar() {
        if (contador < 10) {
            const novoValor = contador + 1;
            const novaLista = [...historico, novoValor];

            setContador(novoValor);
            setHistorico(novaLista);
            guardarDados(novoValor, novaLista);
        }
    }

    function decrementar() {
        if (contador > 0) {
            const novoValor = contador - 1;
            const novaLista = [...historico, novoValor];

            setContador(novoValor);
            setHistorico(novaLista);
            guardarDados(novoValor, novaLista);
        }
    }

    function reset() {
        const novaLista = [...historico, 0];

        setContador(0);
        setHistorico(novaLista);
        guardarDados(0, novaLista);
    }



    useEffect(() => {
        const valorGuardado = localStorage.getItem('contador');
        const historicoGuardado = localStorage.getItem('historico');

        if (valorGuardado !== null) {
            setContador(Number(valorGuardado));
        }

        if (historicoGuardado !== null) {
            setHistorico(JSON.parse(historicoGuardado));
        }
    }, []);



    return (
        <div className="p-5 border rounded-lg">

            <h2 className="text-2xl font-bold mb-4">
                Contador
            </h2>

            <p className="text-4xl font-bold mb-4" style={{ color: cor }}>
                {contador}
            </p>

            <div className="flex gap-2">

                <button
                    onClick={incrementar}
                    disabled={contador === 10}
                    className="bg-green-500 text-white p-2 rounded"
                >
                    Incrementar
                </button>

                <button
                    onClick={decrementar}
                    disabled={contador === 0}
                    className="bg-red-500 text-white p-2 rounded"
                >
                    Decrementar
                </button>

                <button
                    onClick={reset}
                    className="bg-gray-500 text-white p-2 rounded"
                >
                    Reset
                </button>

            </div>

            <h3 className="font-bold mt-5">
                Histórico
            </h3>

            <ul>
                {historico.map((valor, i) => (
                    <li key={i}>
                        {valor}
                    </li>
                ))}
            </ul>

        </div>
    );
}
