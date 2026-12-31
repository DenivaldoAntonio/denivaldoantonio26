
"use client";

import { useState, useEffect } from "react";
import useSWR from "swr";

import { Product } from "../models/interfaces";
import ProdutoCard from "../components/ProdutoCard";

interface CartItem {
    produto: Product;
    quantidade: number;
}

const API_URL = "https://deisishop.pw.deisi.ulusofona.pt";

// Consultar API
const fetcher = async (url: string): Promise<Product[]> => {
    const resposta = await fetch(url);

    if (!resposta.ok) {
        throw new Error("Erro ao obter produtos");
    }

    return resposta.json();
};

export default function ProdutosPage() {

    // Pesquisa
    const [search, setSearch] = useState("");
    const [filteredData, setFilteredData] = useState<Product[]>([]);

    // Ordenação
    const [ordenacao, setOrdenacao] = useState("");

    // Carrinho
    const [cart, setCart] = useState<CartItem[]>([]);
    const [carregado, setCarregado] = useState(false);

    // Favoritos
    const [favoritos, setFavoritos] = useState<number[]>([]);

    // Dados da compra
    const [estudante, setEstudante] = useState(false);
    const [cupao, setCupao] = useState("");
    const [nome, setNome] = useState("");

    // Resposta da compra
    const [respostaCompra, setRespostaCompra] = useState<any>(null);
    const [aComprar, setAComprar] = useState(false);

    // Obter produtos da API
    const { data, error, isLoading } = useSWR<Product[]>(
        API_URL + "/products",
        fetcher
    );

    // Carregar carrinho e favoritos
    useEffect(() => {

        try {
            const dadosCarrinho = localStorage.getItem("cart");
            const dadosFavoritos = localStorage.getItem("favoritos");

            if (dadosCarrinho) {
                setCart(JSON.parse(dadosCarrinho));
            }

            if (dadosFavoritos) {
                setFavoritos(JSON.parse(dadosFavoritos));
            }

        } catch (erro) {
            console.error("Erro ao carregar dados:", erro);
        }

        setCarregado(true);

    }, []);

    // Guardar carrinho
    useEffect(() => {

        if (carregado) {
            localStorage.setItem("cart", JSON.stringify(cart));
        }

    }, [cart, carregado]);

    // Guardar favoritos
    useEffect(() => {

        if (carregado) {
            localStorage.setItem("favoritos", JSON.stringify(favoritos));
        }

    }, [favoritos, carregado]);

    // Pesquisar pelo título ou descrição
    useEffect(() => {

        if (!data) return;

        const textoPesquisa = search.toLowerCase();

        const resultado = data.filter((produto) =>
            produto.title.toLowerCase().includes(textoPesquisa) ||
            produto.description.toLowerCase().includes(textoPesquisa)
        );

        setFilteredData(resultado);

    }, [search, data]);

    // Adicionar produto ao carrinho
    const adicionarCarrinho = (produto: Product) => {

        setCart((atual) => {

            const existe = atual.find(
                (item) => item.produto.id === produto.id
            );

            if (existe) {
                return atual.map((item) =>
                    item.produto.id === produto.id
                        ? {
                            ...item,
                            quantidade: item.quantidade + 1
                        }
                        : item
                );
            }

            return [
                ...atual,
                {
                    produto: produto,
                    quantidade: 1
                }
            ];

        });

    };

    // Adicionar todos os produtos apresentados ao carrinho
    const adicionarTodosCarrinho = () => {

        sortedData.forEach((produto) => {
            adicionarCarrinho(produto);
        });

    };

    // Diminuir quantidade
    const removerCarrinho = (id: number) => {

        setCart((atual) =>
            atual.map((item) =>
                item.produto.id === id
                    ? {
                        ...item,
                        quantidade: item.quantidade - 1
                    }
                    : item
            ).filter((item) => item.quantidade > 0)
        );

    };

    // Remover todas as unidades de um produto
    const removerTudoCarrinho = (id: number) => {

        setCart((atual) =>
            atual.filter((item) => item.produto.id !== id)
        );

    };

    // Limpar carrinho
    const limparCarrinho = () => {
        setCart([]);
    };

    // Adicionar ou retirar favoritos
    const alternarFavorito = (id: number) => {

        setFavoritos((atuais) => {

            if (atuais.includes(id)) {
                return atuais.filter((favorito) => favorito !== id);
            }

            return [...atuais, id];

        });

    };

    // Calcular total
    const total = cart.reduce((soma, item) => {
        return soma + Number(item.produto.price) * item.quantidade;
    }, 0);

    // Ordenar produtos
    const sortedData = [...filteredData].sort((a, b) => {

        if (ordenacao === "nome-asc") {
            return a.title.localeCompare(b.title);
        }

        if (ordenacao === "nome-desc") {
            return b.title.localeCompare(a.title);
        }

        if (ordenacao === "preco-asc") {
            return Number(a.price) - Number(b.price);
        }

        if (ordenacao === "preco-desc") {
            return Number(b.price) - Number(a.price);
        }

        return 0;

    });

    // Comprar produtos
    const comprar = async () => {

        if (cart.length === 0) {
            alert("O carrinho está vazio!");
            return;
        }

        if (nome.trim() === "") {
            alert("Introduza o seu nome!");
            return;
        }

        setAComprar(true);
        setRespostaCompra(null);

        try {

            // Preparar IDs dos produtos
            const produtos: number[] = [];

            cart.forEach((item) => {

                for (let i = 0; i < item.quantidade; i++) {
                    produtos.push(item.produto.id);
                }

            });

            // Enviar pedido à API
            const resposta = await fetch(API_URL + "/buy", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    products: produtos,
                    student: estudante,
                    coupon: cupao,
                    name: nome
                })

            });

            // Receber resposta
            const dados = await resposta.json();

            setRespostaCompra(dados);

            // Limpar carrinho se a compra for bem-sucedida
            if (resposta.ok && !dados.error) {
                setCart([]);
                setCupao("");
                setEstudante(false);
                setNome("");
            }

        } catch (erro) {

            setRespostaCompra({
                error: "Não foi possível contactar a API."
            });

        } finally {
            setAComprar(false);
        }

    };

    // Carregamento
    if (isLoading) {
        return <p>A carregar produtos...</p>;
    }

    // Erro
    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    return (

        <main className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                DEISI Shop
            </h1>

            {/* Pesquisa */}

            <input
                type="text"
                placeholder="Pesquisar produtos por nome ou descrição..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded p-2 mb-4 w-full text-black"
            />

            {/* Ordenação */}

            <select
                value={ordenacao}
                onChange={(e) => setOrdenacao(e.target.value)}
                className="border rounded p-2 mb-6 text-black"
            >
                <option value="">Ordenar por...</option>
                <option value="nome-asc">Nome (A-Z)</option>
                <option value="nome-desc">Nome (Z-A)</option>
                <option value="preco-asc">Preço crescente</option>
                <option value="preco-desc">Preço decrescente</option>
            </select>

            {/* Produtos */}

            <h2 className="text-2xl font-bold mb-4">
                Produtos
            </h2>

            {/* Adicionar todos ao carrinho */}

            <button
                type="button"
                onClick={adicionarTodosCarrinho}
                disabled={sortedData.length === 0}
                className="bg-green-700 text-white px-5 py-3 rounded-lg mb-5 disabled:bg-gray-400"
            >
                Adicionar todos ao carrinho
            </button>

            {sortedData.length === 0 ? (

                <p>Não foram encontrados produtos.</p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                    {sortedData.map((produto) => (

                        <ProdutoCard
                            key={produto.id}
                            produto={produto}
                            adicionar={adicionarCarrinho}
                            favorito={favoritos.includes(produto.id)}
                            alternarFavorito={alternarFavorito}
                        />

                    ))}

                </div>

            )}

            {/* Carrinho */}

            <section className="mt-10 p-5 bg-gray-100 text-black rounded-lg">

                <h2 className="text-2xl font-bold mb-4">
                    Carrinho de compras
                </h2>

                <button
                    type="button"
                    onClick={limparCarrinho}
                    disabled={cart.length === 0}
                    className="bg-red-600 text-white px-4 py-2 rounded mb-4 disabled:bg-gray-400"
                >
                    Limpar carrinho
                </button>

                {cart.length === 0 ? (

                    <p>O carrinho está vazio.</p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                        {cart.map((item) => (

                            <ProdutoCard
                                key={item.produto.id}
                                produto={item.produto}
                                quantidade={item.quantidade}
                                carrinho={true}
                                adicionar={adicionarCarrinho}
                                remover={removerCarrinho}
                                removerTudo={removerTudoCarrinho}
                                favorito={favoritos.includes(item.produto.id)}
                                alternarFavorito={alternarFavorito}
                            />

                        ))}

                    </div>

                )}

                <p className="text-xl font-bold mt-5">
                    Total: {total.toFixed(2)} €
                </p>

            </section>

            {/* Finalizar compra */}

            <section className="mt-6 p-5 bg-white text-black rounded-lg">

                <h2 className="text-2xl font-bold mb-4">
                    Finalizar compra
                </h2>

                <input
                    type="text"
                    placeholder="Nome do comprador"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="border rounded p-2 w-full mb-4"
                />

                <label className="flex items-center gap-2 mb-4">

                    <input
                        type="checkbox"
                        checked={estudante}
                        onChange={(e) => setEstudante(e.target.checked)}
                    />

                    Estudante DEISI

                </label>

                <input
                    type="text"
                    placeholder="Código do cupão"
                    value={cupao}
                    onChange={(e) => setCupao(e.target.value)}
                    className="border rounded p-2 w-full mb-4"
                />

                <button
                    type="button"
                    onClick={comprar}
                    disabled={cart.length === 0 || aComprar}
                    className="bg-green-600 text-white p-3 rounded disabled:bg-gray-400"
                >
                    {aComprar ? "A comprar..." : "Comprar"}
                </button>

                {/* Resultado da compra */}

                {respostaCompra && (

                    <div className="mt-6 p-5 bg-gray-100 rounded-lg">

                        {respostaCompra.error ? (

                            <div>

                                <h3 className="text-xl font-bold text-red-600">
                                    Erro na compra
                                </h3>

                                <p className="mt-2">
                                    {respostaCompra.error}
                                </p>

                            </div>

                        ) : (

                            <div>

                                <h3 className="text-2xl font-bold text-green-700 mb-4">
                                    Compra realizada com sucesso!
                                </h3>

                                <p className="mb-2">
                                    <strong>Referência:</strong>
                                    {" "}{respostaCompra.reference}
                                </p>

                                <p className="mb-2">
                                    <strong>Custo total:</strong>
                                    {" "}{respostaCompra.totalCost} €
                                </p>

                                <p className="mb-4">
                                    {respostaCompra.message}
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setRespostaCompra(null)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded"
                                >
                                    Continuar a comprar
                                </button>

                            </div>

                        )}

                    </div>

                )}

            </section>

        </main>

    );

}
