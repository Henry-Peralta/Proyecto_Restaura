import type { ApiResponse } from "./Api";

export interface MenuItem {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen_url: string;
  categoria: string;
  valoracion: number;
  promedio_valoracion?: number;
  total_votos?: number;
  detalle_html: string | null;
}

export type RespuestaMenu = ApiResponse<MenuItem[]>;