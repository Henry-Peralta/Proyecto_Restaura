import { CONFIG } from "../config";
import type { RespuestaSpMenu, spMenuParams } from "../types/spmenu";

const API_URL = CONFIG.API_URL + CONFIG.ENDPOINTS.SP_MENU;

export const fetchSpMenu = async (
  params: spMenuParams,
  signal?: AbortSignal
): Promise<RespuestaSpMenu> => {
  const url = new URL(API_URL);
  url.searchParams.append("filasPagina", params.filasPagina.toString());
  url.searchParams.append("numeroPagina", params.numeroPagina.toString());
  url.searchParams.append("ordenarPor", params.ordenarPor.toString());
  url.searchParams.append("direccion", params.direccion.toString());

  if (params.buscar.trim() !== "") {
    url.searchParams.append("buscar", params.buscar.toString());
  }

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Error al obtener Menu: ${response.status} ${response.statusText}`);
  }

  return await response.json();
};

export const updateValoracion = async (id: number, valoracion: number) => {
  const response = await fetch(`${API_URL}/${id}/valoracion`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ valoracion }),
  });

  if (!response.ok) {
    throw new Error("No se pudo guardar la valoración");
  }

  return await response.json();
};