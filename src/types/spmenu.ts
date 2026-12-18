import type { ApiResponse } from "./Api";

export interface SpMenuItem {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen_url: string;
  categoria: string;
  en_menu: number;
  es_especial: number;
  id_categoria: number | null;
  valoracion: number;
  promedio_valoracion?: number;
  total_votos?: number;
  detalle_html: string | null;
}

export interface Paginacion {
  total_filas: number;
  total_Paginas: number;
  filas_Pagina: number;
  numero_Pagina: number;
}

export type RespuestaSpMenu = ApiResponse<SpMenuItem[]> & {
  paginacion?: Paginacion;
};

export interface spMenuParams {
  filasPagina: number;
  numeroPagina: number;
  ordenarPor: string;
  direccion: "ASC" | "DESC";
  buscar: string;
}