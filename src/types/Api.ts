import type { Paginacion } from "./spmenu";

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  paginacion?: Paginacion;
}