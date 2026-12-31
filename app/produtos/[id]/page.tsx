
"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import useSWR from "swr";

import { Product } from "../../models/interfaces";
import ProdutoDetalhe from "../../components/ProdutoDetalhe";

const API_URL = "https://deisishop.pw.deisi.ulusofona.pt";

// Consultar a API
const fetcher = async (url: string) => {

    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error("Erro ao obter os detalhes do produto");
    }

    return resposta.json();

};

// Componente com os detalhes do produto
function ProdutoConteudo() {

    // Obter o ID da rota
    const params = useParams<{ id: string }>();
    const id = params.id;

    // Navegação
    const router = useRouter();

    // Consultar produto na API
    const { data, error, isLoading } = useSWR<Product>(
        API_URL + "/products/" + id,
        fetcher
    );

    // Carregamento
    if (isLoading) {
        return (
            <main className="p-6">
                <p>A carregar produto...</p>
            </main>
        );
    }

    // Erro
    if (error) {
        return (
            <main className="p-6">

                <p className="text-red-600">
                    Erro: {error.message}
                </p>

                <button
                    onClick={() => router.push("/produtos")}
                    className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
                >
                    Voltar aos produtos
                </button>

            </main>
        );
    }

    // Produto não encontrado
    if (!data) {
        return (
            <main className="p-6">

                <p>Produto não encontrado.</p>

                <button
                    onClick={() => router.push("/produtos")}
                    className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
                >
                    Voltar aos produtos
                </button>

            </main>
        );
    }

    return (

        <main className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Detalhes do produto
            </h1>

            {/* Mostrar detalhes do produto */}

            <ProdutoDetalhe produto={data} />

            {/* Voltar à loja */}

            <button
                onClick={() => router.push("/produtos")}
                className="bg-blue-600 text-white px-4 py-2 rounded mt-6"
            >
                Voltar aos produtos
            </button>

        </main>

    );
}

// Página principal
export default function ProdutoPage() {

    return (

        <Suspense
            fallback={
                <main className="p-6">
                    <p>A carregar produto...</p>
                </main>
            }
        >

            <ProdutoConteudo />

        </Suspense>

    );
}
