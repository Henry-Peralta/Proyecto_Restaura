interface props {
  filasPagina: number
  onFilas: (filas: number) => void
  buscar: string
  onBuscar: (valor: string) => void
}

export const MenuFiltro = ({ filasPagina, onFilas, buscar, onBuscar }: props) => (
  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-[#fbfbfb] p-4 shadow-xs">
    <input
      type="text"
      value={buscar}
      onChange={(e) => onBuscar(e.target.value)}
      placeholder="Buscar Comida mediante nombre, categoria,precio"
      className="w-full max-w-sm rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 shadow-2xs transition-all focus:border-[#91a042] focus:outline-none focus:ring-2 focus:ring-[#91a042]/20"
    />
    <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-600">
      <label htmlFor="filasPagina" className="text-xs font-semibold uppercase tracking-wider text-stone-500">
        Mostrar
      </label>
      <select
        id="filasPagina"
        value={filasPagina}
        onChange={(e) => onFilas(Number(e.target.value))}
        className="bg-transparent font-bold text-stone-800 focus:outline-none cursor-pointer"
      >
        {[8, 12, 16, 20].map(n => <option key={n}>{n}</option>)}
      </select>
    </div>
  </div>
)