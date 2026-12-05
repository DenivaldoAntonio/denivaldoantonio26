
"use client";

import { useState } from "react";

export default function InputPage() {


    const [texto, setTexto] = useState("");
    const [tecnologia, setTecnologia] = useState("HTML");
    const [tarefa, setTarefa] = useState("");
    const [tarefas, setTarefas] = useState<string[]>([]);
    const [editar, setEditar] = useState(-1);

    function adicionarTarefa() {

        if (tarefa.trim() === "") {
            return;
        }

        if (editar === -1) {

            setTarefas([...tarefas, tarefa]);

        } else {

            const novaLista = [...tarefas];
            novaLista[editar] = tarefa;

            setTarefas(novaLista);
            setEditar(-1);

        }

        setTarefa("");
    }


    function editarTarefa(index: number) {

        setTarefa(tarefas[index]);
        setEditar(index);

    }


    function apagarTarefa(index: number) {

        const novaLista = tarefas.filter(function(item, i) {
            return i !== index;
        });

        setTarefas(novaLista);
        setEditar(-1);
        setTarefa("");

    }


    return (

        <main className="p-5">

            <h2 className="text-2xl font-bold mb-5">
                Página Input
            </h2>


            {/* Input de texto */}

            <div className="mb-5">

                <h3 className="font-bold">
                    Escrever texto
                </h3>

                <input
                    type="text"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    placeholder="Escreve alguma coisa..."
                    className="border p-2 rounded w-full"
                />

                <p className="mt-2">
                    Texto digitado: {texto}
                </p>

            </div>


            {/* Seletor de tecnologias */}

            <div className="mb-5">

                <h3 className="font-bold">
                    Escolher tecnologia
                </h3>

                <select
                    value={tecnologia}
                    onChange={(e) => setTecnologia(e.target.value)}
                    className="border p-2 rounded"
                >
                    <option value="HTML">HTML</option>
                    <option value="CSS">CSS</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="TypeScript">TypeScript</option>
                    <option value="React">React</option>
                    <option value="Next.js">Next.js</option>
                </select>

                <p className="mt-2">
                    Tecnologia selecionada: {tecnologia}
                </p>

            </div>


            {/* Lista de tarefas */}

            <div>

                <h3 className="font-bold mb-2">
                    Lista de tarefas
                </h3>

                <input
                    type="text"
                    value={tarefa}
                    onChange={(e) => setTarefa(e.target.value)}
                    placeholder="Nova tarefa..."
                    className="border p-2 rounded"
                />

                <button
                    onClick={adicionarTarefa}
                    className="bg-blue-500 text-white p-2 rounded ml-2"
                >
                    {editar === -1 ? "Adicionar" : "Guardar"}
                </button>


                <ul className="mt-4">

                    {tarefas.map((item, index) => (

                        <li key={index} className="mb-2">

                            {item}

                            <button
                                onClick={() => editarTarefa(index)}
                                className="bg-yellow-500 text-white p-1 rounded ml-3"
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => apagarTarefa(index)}
                                className="bg-red-500 text-white p-1 rounded ml-2"
                            >
                                Apagar
                            </button>

                        </li>

                    ))}

                </ul>

            </div>

        </main>

    );

}
