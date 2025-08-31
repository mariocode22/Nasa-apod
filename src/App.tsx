import { useNasaApods } from "./hooks/useNasaApods";
import PodsCard from './Components/PodsCard';
import type{ Astros } from "./types/types";  // 👈 importa tu interfaz

export function App() {
  const { data, loading, error } = useNasaApods();

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">

      {/* Fondo estrellado */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-900 to-black -z-10">
        <div className="absolute inset-0 opacity-30">
          {[...Array(80)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Estado de carga */}
      {loading && (
        <div className="flex-grow flex items-center justify-center p-6 text-center">
          <p className="text-2xl md:text-3xl font-bold text-white animate-pulse">
            🚀 Cargando...
          </p>
        </div>
      )}

      {/* Estado de error */}
      {error && (
        <div className="flex-grow flex items-center justify-center p-6 text-center">
          <p className="text-lg md:text-2xl text-red-400 font-semibold">
            ❌ {error} {/* 👈 así muestras el string que definiste en types.ts */}
          </p>
        </div>
      )}

      {/* Contenido normal */}
      {!loading && !error && (
        <>
          <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                NASA Astronomy Pictures of the Day
              </h1>
              <p className="text-sm sm:text-base text-gray-200 mt-2">
                Descubre las maravillas del cosmos ({data.length} imágenes)
              </p>
            </div>
          </header>

          {/* Grid */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
              {data.map((item: Astros, index: number) => ( // 👈 tipa item e index
                <PodsCard key={item.date ?? index} data={item} />
              ))}
            </div>
          </main>
        </>
      )}
    </div>
  );
}
