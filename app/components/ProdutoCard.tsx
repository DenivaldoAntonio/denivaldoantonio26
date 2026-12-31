
import Link from "next/link";
import { Product } from "../models/interfaces";

interface Props {
    produto: Product;
    adicionar?: (produto: Product) => void;
    remover?: (id: number) => void;
    removerTudo?: (id: number) => void;
    quantidade?: number;
    carrinho?: boolean;
    favorito?: boolean;
    alternarFavorito?: (id: number) => void;
}

export default function ProdutoCard({
    produto,
    adicionar,
    remover,
    removerTudo,
    quantidade = 0,
    carrinho = false,
    favorito = false,
    alternarFavorito
}: Props) {

    return (

        <article className="bg-white text-black border rounded-lg p-4 m-2">

            {/* Título e coração */}

            <div className="flex justify-between items-start gap-2 mb-3">

                <h2 className="text-xl font-bold">
                    {produto.title}
                </h2>

                <button
                    type="button"
                    onClick={() => alternarFavorito?.(produto.id)}
                    aria-label={favorito ? "Retirar dos favoritos" : "Adicionar aos favoritos"}
                    aria-pressed={favorito}
                    title={favorito ? "Retirar dos favoritos" : "Adicionar aos favoritos"}
                    className={`text-3xl cursor-pointer ${
                        favorito
                            ? "text-pink-600"
                            : "text-gray-400 hover:text-pink-500"
                    }`}
                >
                    {favorito ? "♥" : "♡"}
                </button>

            </div>

            {/* Imagem do produto */}

            <img
                src={"https://deisishop.pw.deisi.ulusofona.pt" + produto.image}
                alt={produto.title}
                className="w-40 h-40 object-contain mb-3"
            />

            {/* Preço */}

            <p className="font-bold mb-3">
                Preço: {Number(produto.price).toFixed(2)} €
            </p>

            {carrinho ? (

                <div>

                    {/* Quantidade */}

                    <p className="font-semibold mb-2">
                        Quantidade: {quantidade}
                    </p>

                    {/* Diminuir quantidade */}

                    <button
                        type="button"
                        onClick={() => remover?.(produto.id)}
                        className="bg-red-600 text-white px-4 py-2 rounded mr-2"
                    >
                        −
                    </button>

                    {/* Aumentar quantidade */}

                    <button
                        type="button"
                        onClick={() => adicionar?.(produto)}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        +
                    </button>

                    {/* Subtotal */}

                    <p className="font-bold mt-3">
                        Subtotal: {(Number(produto.price) * quantidade).toFixed(2)} €
                    </p>

                    {/* Remover todas as unidades */}

                    <button
                        type="button"
                        onClick={() => removerTudo?.(produto.id)}
                        className="bg-red-800 text-white px-4 py-2 rounded mt-3"
                    >
                        Remover produto
                    </button>

                </div>

            ) : (

                <div>

                    {/* Consultar detalhes */}

                    <Link
                        href={"/produtos/" + produto.id}
                        className="bg-blue-600 text-white p-2 rounded mr-2"
                    >
                        +info
                    </Link>

                    {/* Adicionar ao carrinho */}

                    <button
                        type="button"
                        onClick={() => adicionar?.(produto)}
                        className="bg-green-600 text-white p-2 rounded"
                    >
                        Adicionar ao carrinho
                    </button>

                </div>

            )}

        </article>

    );

}
