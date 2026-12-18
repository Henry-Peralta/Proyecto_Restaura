import { useSpMenu } from "./useSpMenu"
import { MenuPaginacion } from "./MenuPaginacion"
import { MenuFiltro } from "./MenuFiltro"

const COLUMNAS = [
  { Key: "id", label: "Codigo" },
  { Key: "nombre", label: "Nombre" },
  { Key: "descripcion", label: "Descripcion" },
  { Key: "precio", label: "Precio" },
  { Key: "categoria", label: "Categoria" },
] as const

export const MenuTabla = () => {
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
  } = useSpMenu()

  if (isPending) {
    return <p className="py-12 text-center text-sm font-medium text-stone-500">Cargando...</p>
  }
  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
        <p className="font-semibold">Ocurrio un error</p>
        <p className="text-sm">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-red-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
        >
          Reintentar
        </button>
      </div>
    )
  }
  const spMenu = data.data
  if (!spMenu || spMenu.length === 0) {
    return <p className="py-12 text-center text-sm text-stone-500">No hay marcas registradas</p>
  }
  return (
    <div className="space-y-6">
      <MenuFiltro
        filasPagina={params.filasPagina}
        onFilas={(filasPagina) => actualizar({ filasPagina })}
        buscar={params.buscar}
        onBuscar={(buscar) => actualizar({ buscar })}
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {COLUMNAS.map(({ Key, label }) => (
          <button
            key={Key}
            onClick={() => ordenar(Key)}
            className="rounded-xl bg-stone-800 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-50 transition-colors hover:bg-[#91a042] cursor-pointer"
          >
            {label}
            {params.ordenarPor === Key && (params.direccion === "ASC" ? " ▲" : " ▼")}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {spMenu.map(item => (
          <div
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#91a042]/50 hover:shadow-md"
          >
            <div className="relative h-48 w-full overflow-hidden bg-stone-100">
              <img
                src={item.imagen_url}
                alt={item.nombre}
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#91a042] shadow-2xs">
                {item.categoria}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-400">#{item.id}</span>
                  <span className="rounded-lg bg-[#91a042]/15 px-2.5 py-0.5 text-sm font-extrabold text-[#7d8b35]">
                    S/ {item.precio}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900 group-hover:text-[#91a042] transition-colors">
                  {item.nombre}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  {item.descripcion}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <MenuPaginacion paginacion={data.paginacion} onCambiar={cambiarPagina} />
    </div>
  )
}