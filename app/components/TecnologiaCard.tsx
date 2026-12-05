
import Image from "next/image";
import ContadorPersonalizado from "@/app/components/ContadorPersonalizado";

type Props = {
    tecnologia: any;
    onClick: () => void;
};

export default function TecnologiaCard({ tecnologia, onClick }: Props) {

    return (
        <div
            onClick={onClick}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-lg"
        >

            <Image
                src={"/tecnologias/" + tecnologia.image}
                alt={tecnologia.title}
                width={100}
                height={100}
            />

            <h3 className="text-xl font-bold mt-4 text-gray-900">
                {tecnologia.title}
            </h3>

            <p className="text-gray-600 mt-2">
                {tecnologia.description}
            </p>

            <p className="text-yellow-500 font-bold mt-4">
                Rating: {tecnologia.rating}/5
            </p>

            <div className="mt-4" onClick={(e) => e.stopPropagation()}>
                <ContadorPersonalizado title={tecnologia.title} />
            </div>

            <p className="text-blue-600 mt-3">
                Ver detalhes
            </p>

        </div>
    );

}
