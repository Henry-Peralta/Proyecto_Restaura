import { useState } from "react";
import { useSpMenu } from "./useSpMenu";
import { MenuPaginacion } from "./MenuPaginacion";
import { MenuFiltro } from "./MenuFiltro";
import {
  ProductoModal,
  type ProductoModalData,
} from "../../components/ProductoModal";

const COLUMNAS = [
  { Key: "id", label: "Codigo" },
  { Key: "nombre", label: "Nombre" },
  { Key: "descripcion", label: "Descripcion" },
  { Key: "precio", label: "Precio" },
  { Key: "categoria", label: "Categoria" },
] as const;

export const SpMenuPage = () => {
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<ProductoModalData | null>(null);

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    params,
    actualizar,
    cambiarPagina,
    ordenar,
  } = useSpMenu();

  if (isPending) {
    return (
      <section className="relative w-full py-20 bg-white font-serif">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-[#777777] font-sans py-12">
            Cargando súper menú...
          </p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="relative w-full py-20 bg-white font-serif">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center font-sans py-12 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
            <p className="font-semibold">Ocurrio un error</p>
            <p className="text-sm mt-1">{error.message}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#222222] text-white hover:bg-[#91a042] transition-colors rounded-xl cursor-pointer"
            >
              Reintentar
            </button>
          </div>
        </div>
      </section>
    );
  }

  const spMenu = data.data;

  return (
    <section className="relative w-full py-20 bg-white font-serif">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#222222] font-serif mb-2">
            Súper Menú
          </h2>
          <p className="text-[#a0a0a0] font-sans text-xs tracking-wider">
            ¡Explora toda nuestra carta completa de platos y especialidades!
          </p>
        </div>

        <MenuFiltro
          filasPagina={params.filasPagina}
          onFilas={(filasPagina) => actualizar({ filasPagina })}
          buscar={params.buscar}
          onBuscar={(buscar) => actualizar({ buscar })}
        />

        <div className="mb-8 flex flex-wrap gap-2 font-sans">
          {COLUMNAS.map(({ Key, label }) => (
            <button
              key={Key}
              type="button"
              onClick={() => ordenar(Key)}
              className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl border transition-colors cursor-pointer ${
                params.ordenarPor === Key
                  ? "bg-[#91a042] text-white border-[#91a042]"
                  : "bg-white text-[#222222] border-gray-200 hover:border-[#91a042] hover:text-[#91a042]"
              }`}
            >
              {label}
              {params.ordenarPor === Key &&
                (params.direccion === "ASC" ? " ▲" : " ▼")}
            </button>
          ))}
        </div>

        {!spMenu || spMenu.length === 0 ? (
          <p className="text-center text-[#777777] font-sans py-12">
            No hay platos registrados
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {spMenu.map((item) => {
              const estrellas = Math.max(
                0,
                Math.min(5, Number(item.valoracion) || 0)
              );

              return (
                <article
                  key={item.id}
                  onClick={() =>
                    setProductoSeleccionado({
                      id: item.id,
                      nombre: item.nombre,
                      descripcion: item.descripcion,
                      precio: item.precio,
                      imagen: item.imagen_url,
                      categoria: item.categoria,
                      valoracion: item.valoracion,
                      promedio_valoracion: item.promedio_valoracion,
                      total_votos: item.total_votos,
                      detalle_html: item.detalle_html,
                    })
                  }
                  className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#fbfbfb] border border-gray-100 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-stone-100">
                    <img
                      src={item.imagen_url}
                      alt={item.nombre}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-[#91a042] shadow-2xs">
                      {item.categoria}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-[#222222]/85 px-2.5 py-1 font-sans text-[11px] font-semibold text-white">
                      #{item.id}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 bg-white">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="text-lg font-bold text-[#222222] font-serif leading-snug group-hover:text-[#91a042] transition-colors">
                          {item.nombre}
                        </h3>
                        <span className="shrink-0 font-sans text-sm font-extrabold text-[#91a042]">
                          S/ {item.precio}
                        </span>
                      </div>

                      <p className="text-[#777777] font-sans text-xs leading-relaxed">
                        {item.descripcion}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between font-sans text-[11px] text-[#a0a0a0]">
                      <div className="flex items-center gap-1">
                        <span className="text-amber-400">
                          {"★".repeat(estrellas)}
                          <span className="text-stone-300">
                            {"★".repeat(5 - estrellas)}
                          </span>
                        </span>
                        <span>({item.total_votos ?? 0})</span>
                      </div>
                      <span className="text-[#91a042] font-bold">
                        Ver detalle →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <MenuPaginacion
          paginacion={data.paginacion}
          onCambiar={cambiarPagina}
        />
      </div>

      <ProductoModal
        producto={productoSeleccionado}
        onClose={() => setProductoSeleccionado(null)}
      />
    </section>
  );
};