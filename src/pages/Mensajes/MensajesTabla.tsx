import { useState, type SubmitEvent } from "react"
import type { Mensaje, MensajeInput } from "../../types/Mensajes"
import { useMensajes } from "./useMensaje"

const VACIO: MensajeInput = { nombre: "", correo: "", mensaje: "" }
const INPUT_CLS =
    "rounded-xl border-2 border-[#91a042]/50 bg-white px-3.5 py-2.5 font-sans text-sm text-[#222222] placeholder:text-[#777777] focus:border-[#91a042] focus:ring-2 focus:ring-[#91a042]/30 focus:outline-none"

export const MensajeTabla = () => {
    const {
        mensajes,
        cargando,
        error,
        refetch,
        crearMensaje,
        actualizaMensaje,
        eliminarMensaje,
        guardando,
    } = useMensajes()
    const [form, setForm] = useState<MensajeInput>(VACIO)
    const [EditId, setEditId] = useState<number | null>(null)

    if (cargando) {
        return <p className="py-12 text-center font-sans text-[#777777]">Cargando...</p>
    }
    if (error) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 font-sans">
                <p className="font-semibold">Ocurrió un error</p>
                <p className="text-sm">{error}</p>
                <button
                    onClick={() => refetch()}
                    className="mt-3 rounded-lg bg-[#222222] px-4 py-2 text-sm text-white hover:bg-[#91a042] transition-colors cursor-pointer"
                >
                    Reintentar
                </button>
            </div>
        )
    }

    if (!mensajes || mensajes.length === 0) {
        return <p className="py-12 text-center font-sans text-[#777777]">No hay mensajes registradas</p>
    }

    const reset = () => {
        setEditId(null)
        setForm(VACIO)
    }

    const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (EditId) await actualizaMensaje({ idmensaje: EditId, data: form })
        else await crearMensaje(form)
        reset()
    }

    const onEdit = ({ idmensaje, nombre, correo, mensaje }: Mensaje) => {
        setEditId(idmensaje)
        setForm({ nombre, correo, mensaje })
    }

    return (
        <div className="space-y-8 font-sans">
            <form
                onSubmit={onSubmit}
                className="rounded-2xl border-2 border-[#91a042] bg-[#91a042]/10 p-5 shadow-xs"
            >
                <div className="mb-4 flex items-center justify-between border-b border-[#91a042]/30 pb-2.5">
                    <span className="font-serif text-base font-bold text-[#222222]">
                        {EditId ? `Editar mensaje #${EditId}` : "Agregar nuevo mensaje"}
                    </span>
                    <span className="rounded-full bg-[#91a042] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                        Formulario
                    </span>
                </div>

                <div className="flex flex-wrap items-end gap-3">
                    <div className="flex flex-col gap-1 w-full sm:w-44">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                            Nombre
                        </label>
                        <input
                            type="text"
                            value={form.nombre}
                            placeholder="Nombre del emisor"
                            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                            required
                            className={INPUT_CLS}
                        />
                    </div>

                    <div className="flex flex-col gap-1 w-full sm:w-52">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                            Correo
                        </label>
                        <input
                            type="text"
                            value={form.correo}
                            placeholder="Correo electrónico"
                            onChange={(e) => setForm({ ...form, correo: e.target.value })}
                            required
                            className={INPUT_CLS}
                        />
                    </div>

                    <div className="flex flex-col gap-1 w-full lg:flex-1 lg:min-w-95">
                        <label className="text-xs font-bold uppercase tracking-wider text-[#91a042]">
                            Mensaje
                        </label>
                        <input
                            type="text"
                            value={form.mensaje}
                            placeholder="Escribe aquí el mensaje completo..."
                            onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                            required
                            className={INPUT_CLS}
                        />
                    </div>

                    <button
                        disabled={guardando}
                        className="rounded-xl bg-[#91a042] px-5 py-2.5 text-sm font-bold text-white shadow-xs cursor-pointer hover:bg-[#222222] transition-colors disabled:opacity-50"
                    >
                        {EditId ? "Actualizar" : "Agregar"}
                    </button>
                    {EditId && (
                        <button
                            type="button"
                            onClick={reset}
                            className="rounded-xl border border-[#222222] bg-white px-4 py-2.5 text-sm font-bold text-[#222222] hover:bg-[#222222] hover:text-white transition-colors cursor-pointer"
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </form>

            <div className="overflow-x-auto rounded-2xl border-2 border-[#91a042]/40 bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                    <thead className="bg-[#222222] text-white border-b-4 border-[#91a042]">
                        <tr>
                            {["Código", "Nombre", "Correo", "Mensaje", "Acciones"].map((h) => (
                                <th
                                    className="px-5 py-4 text-xs font-bold uppercase tracking-wider"
                                    key={h}
                                >
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#91a042]/15">
                        {mensajes.map((Mensaje, index) => (
                            <tr
                                key={Mensaje.idmensaje}
                                className="odd:bg-white even:bg-[#fbfbfb] hover:bg-[#91a042]/15 transition-colors"
                            >
                                <td className="px-5 py-4 font-bold text-[#91a042]">#{index + 1}</td>
                                <td className="px-5 py-4 font-semibold text-[#222222]">{Mensaje.nombre}</td>
                                <td className="px-5 py-4 text-[#777777]">{Mensaje.correo}</td>
                                <td className="px-5 py-4 text-[#222222]">{Mensaje.mensaje}</td>
                                <td className="p-2 space-x-2">
                                    <button
                                        onClick={() => onEdit(Mensaje)}
                                        className="rounded-lg border border-[#91a042] bg-[#91a042]/10 px-3 py-1.5 text-xs font-bold text-[#91a042] hover:bg-[#91a042] hover:text-white transition-colors cursor-pointer"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => confirm("¿Eliminar?") && eliminarMensaje(Mensaje.idmensaje)}
                                        className="rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors cursor-pointer"
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}