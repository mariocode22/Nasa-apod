import type { Astros } from "../types/types";


interface PodsCardProps {
    data: Astros
}

export default function PodsCard({ data: { title, hdurl, explanation } }: PodsCardProps) {
    return (
        <div className="relative">
            {/* Card principal */}
            <div
                className="relative bg-black/40 backdrop-blur-md border border-purple-500/30 
        rounded-2xl p-6 m-4 transition-all duration-700 
        hover:scale-105 hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/25 hover:bg-black/60 
        overflow-hidden h-full flex flex-col"
            >
                {/* Título */}
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent mb-6 leading-tight">
                    {title}
                </h3>

                {/* Imagen */}
                {hdurl && (
                    <div className="relative mb-6 overflow-hidden rounded-xl group">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 rounded-xl" />

                        <div
                            className="absolute inset-0 bg-gradient-conic from-purple-500/20 via-transparent to-cyan-500/20 rounded-xl group-hover:animate-spin"
                            style={{ animationDuration: "8s" }}
                        />

                        <img
                            src={hdurl}
                            alt={title}
                            className="w-full h-64 object-cover rounded-xl transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                        />
                    </div>
                )}

                {/* Descripción con scroll */}
                <div className="relative flex-1">
                    <div className="absolute -left-2 top-0 w-1 h-full bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500 rounded-full opacity-60" />
                    <div className="pl-4 text-sm md:text-base text-gray-300 leading-relaxed h-32 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
                        {explanation}
                    </div>
                </div>
            </div>
        </div>
    );
}