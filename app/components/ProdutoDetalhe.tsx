
import { Product } from "../models/interfaces";

interface Props {
    produto: Product;
}

export default function ProdutoDetalhe({ produto }: Props) {

    return (

        <article className="bg-white text-black border rounded-lg p-6 max-w-3xl">

            {/* Nome do produto */}

            <h2 className="text-2xl font-bold mb-6">
                {produto.title}
            </h2>

            {/* Imagem */}

            <div className="flex justify-center mb-6">

                <img
                    src={"https://deisishop.pw.deisi.ulusofona.pt" + produto.image}
                    alt={produto.title}
                    className="w-64 h-64 object-contain"
                />

            </div>

            {/* Preço */}

            <p className="text-xl font-bold mb-4">
                Preço: {Number(produto.price).toFixed(2)} €
            </p>

            {/* Categoria */}

            <p className="mb-4">
                <strong>Categoria:</strong> {produto.category}
            </p>

            {/* Descrição */}

            <div className="mb-6">

                <h3 className="text-lg font-bold mb-2">
                    Descrição
                </h3>

                <p className="leading-relaxed">
                    {produto.description}
                </p>

            </div>

            {/* Avaliação */}

            <div className="border-t pt-4">

                <h3 className="text-lg font-bold mb-2">
                    Avaliação do produto
                </h3>

                <p className="mb-1">
                    <strong>Classificação:</strong> {produto.rating.rate} / 5
                </p>

                <p>
                    <strong>Número de avaliações:</strong> {produto.rating.count}
                </p>

            </div>

        </article>

    );

}
