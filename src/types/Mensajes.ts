import type { ApiResponse } from "./Api";

export interface Mensaje {
  idmensaje: number;
  nombre: string;
  correo: string;
  mensaje: string;
}

export type MensajeInput = Omit<Mensaje, "idmensaje">;

export type RespuestaMensajes = ApiResponse<Mensaje[]>;
export type RespuestaMensaje = ApiResponse<Mensaje>;