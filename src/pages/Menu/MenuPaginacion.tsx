import type { Paginacion } from "../../types/spmenu"

interface props {
  paginacion?: Paginacion
  onCambiar: (pagina: number) => void
}

export const MenuPaginacion = ({ paginacion, onCambiar }: props) => {
  const numero_Pagina = paginacion?.numero_Pagina ?? 1
  const total_Paginas = paginacion?.total_Paginas ?? 1
  const total_filas = paginacion?.total_filas ?? 0

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-[#fbfbfb] px-5 py-4 text-sm text-stone-500">
      <span>
        Página <strong className="font-bold text-stone-900">{numero_Pagina}</strong> de{" "}
        <strong className="font-bold text-stone-900"> {total_Paginas || 1} </strong>{" "}
        <span className="ml-1 rounded-full bg-stone-200/70 px-2.5 py-0.5 text-xs font-medium text-stone-700">
          ({total_filas} registros)
        </span>
      </span>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onCambiar(numero_Pagina - 1)}
          disabled={numero_Pagina <= 1}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-stone-700 transition-colors hover:border-[#91a042] hover:bg-[#91a042] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          anterior
        </button>
        <button
          onClick={() => onCambiar(numero_Pagina + 1)}
          disabled={numero_Pagina >= total_Paginas}
          className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#91a042] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          siguiente
        </button>
      </div>
    </div>
  )
}