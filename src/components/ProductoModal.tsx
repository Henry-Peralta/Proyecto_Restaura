import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateValoracion } from "../services/spmenu.service";

export interface ProductoModalData {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number | string;
  imagen: string;
  categoria: string;
  valoracion: number;
  promedio_valoracion?: number;
  total_votos?: number;
  detalle_html: string | null;
}

interface RespuestaValoracion {
  success?: boolean;
  message?: string;
  data?: {
    id: number;
    valoracion: number;
    promedio_valoracion: number;
    total_votos: number;
  };
  valoracion?: number;
  promedio_valoracion?: number;
  total_votos?: number;
}

interface Props {
  producto: ProductoModalData | null;
  onClose: () => void;
}

export const ProductoModal = ({ producto, onClose }: Props) => {
  const queryClient = useQueryClient();
  const [hoverStar, setHoverStar] = useState(0);
  const [valoracionActual, setValoracionActual] = useState(0);
  const [promedioActual, setPromedioActual] = useState(0);
  const [totalVotosActual, setTotalVotosActual] = useState(0);
  const [mensajeEstado, setMensajeEstado] = useState<string | null>(null);

  useEffect(() => {
    if (producto) {
      const estrellasBase = Number(producto.valoracion) || 0;
      const votosBase = Number(producto.total_votos) || 0;
      const promedioBase =
        producto.promedio_valoracion !== undefined
          ? Number(producto.promedio_valoracion) || 0
          : estrellasBase;

      setValoracionActual(estrellasBase);
      setPromedioActual(promedioBase);
      setTotalVotosActual(votosBase);
      setHoverStar(0);
      setMensajeEstado(null);
    }
  }, [producto]);

  useEffect(() => {
    if (!producto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [producto, onClose]);

  const mutation = useMutation({
    mutationFn: (estrellas: number) => updateValoracion(producto!.id, estrellas),
    onSuccess: (respuesta: RespuestaValoracion, estrellas: number) => {
      const payload = respuesta?.data ?? respuesta;

      const nuevaValoracion =
        payload?.valoracion !== undefined
          ? Number(payload.valoracion) || 0
          : estrellas;

      const nuevoPromedio =
        payload?.promedio_valoracion !== undefined
          ? Number(payload.promedio_valoracion) || 0
          : nuevaValoracion;

      const nuevosVotos =
        payload?.total_votos !== undefined
          ? Number(payload.total_votos) || 0
          : totalVotosActual + 1;

      setValoracionActual(nuevaValoracion);
      setPromedioActual(nuevoPromedio);
      setTotalVotosActual(nuevosVotos);
      setMensajeEstado("Valoración guardada y recalculada");

      queryClient.invalidateQueries({ queryKey: ["SpMenuItem"] });
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      queryClient.invalidateQueries({ queryKey: ["especiales"] });
    },
    onError: () => {
      setMensajeEstado("No se pudo guardar");
    },
  });

  if (!producto) return null;

  const precioFormateado = (() => {
    const num = Number(producto.precio);
    if (Number.isNaN(num)) return String(producto.precio);
    return Number.isInteger(num) ? String(num) : num.toFixed(2);
  })();

  const promedioTexto = Number.isInteger(promedioActual)
    ? String(promedioActual)
    : promedioActual.toFixed(2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 font-bold text-stone-800 shadow-md transition-colors hover:bg-[#91a042] hover:text-white cursor-pointer"
        >
          ✕
        </button>

        <div className="relative h-72 w-full bg-stone-100">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="h-full w-full object-cover"
          />
          {producto.categoria && (
            <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-[#91a042] shadow-sm">
              {producto.categoria}
            </span>
          )}
        </div>

        <div className="p-6 md:p-7 font-sans">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#222222]">
              {producto.nombre}
            </h3>
            <span className="shrink-0 rounded-xl bg-[#91a042]/15 px-3.5 py-1 text-base font-extrabold text-[#7d8b35]">
              S/ {precioFormateado}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  disabled={mutation.isPending}
                  onMouseEnter={() => setHoverStar(star)}
                  onMouseLeave={() => setHoverStar(0)}
                  onClick={() => mutation.mutate(star)}
                  aria-label={`Calificar con ${star} estrellas`}
                  className="text-2xl leading-none transition-transform hover:scale-110 cursor-pointer disabled:opacity-50"
                >
                  <span
                    className={
                      star <= (hoverStar || valoracionActual)
                        ? "text-amber-400"
                        : "text-stone-300"
                    }
                  >
                    ★
                  </span>
                </button>
              ))}
            </div>

            <span className="text-xs font-semibold text-stone-600">
              {mutation.isPending
                ? "Recalculando..."
                : `${valoracionActual} / 5 estrellas • Prom. ${promedioTexto} (${totalVotosActual} ${
                    totalVotosActual === 1 ? "voto" : "votos"
                  })`}
            </span>

            {mensajeEstado && !mutation.isPending && (
              <span
                className={`text-xs font-medium ${
                  mutation.isError ? "text-red-600" : "text-[#7d8b35]"
                }`}
              >
                - {mensajeEstado}
              </span>
            )}
          </div>

          <div className="mt-5 border-t border-stone-100 pt-4 text-sm leading-relaxed text-stone-600">
            {producto.detalle_html ? (
              <div
                className="space-y-2 [&_h4]:font-serif [&_h4]:text-base [&_h4]:font-bold [&_h4]:text-[#222222] [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:font-semibold [&_strong]:text-stone-900"
                dangerouslySetInnerHTML={{ __html: producto.detalle_html }}
              />
            ) : (
              <p>{producto.descripcion}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};