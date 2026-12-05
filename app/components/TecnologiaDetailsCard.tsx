
import Image from "next/image";
import ContadorPersonalizado from "@/app/components/ContadorPersonalizado";

type Props = {
    tecnologia: any;
    fechar: () => void;
};

export default function TecnologiaDetailsCard({ tecnologia, fechar }: Props) {

    return (
        <div className="bg-white rounded-xl shadow-md p-6 max-w-lg mx-auto text-center">

            <Image
                src={"/tecnologias/" + tecnologia.image}
                alt={tecnologia.title}
                width={150}
                height={150}
                className="mx-auto"
            />

            <h2 className="text-2xl font-bold mt-4 text-gray-900">
                {tecnologia.title}
            </h2>

            <p className="text-gray-600 mt-3">
                {tecnologia.description}
            </p>

            <p className="text-yellow-500 font-bold mt-4">
                Rating: {tecnologia.rating}/5
            </p>

            <div className="mt-5">
                <ContadorPersonalizado title={tecnologia.title} />
            </div>

            <button
                onClick={fechar}
                className="bg-gray-700 text-white p-2 rounded mt-5"
            >
                Voltar
            </button>

        </div>
    );

}
