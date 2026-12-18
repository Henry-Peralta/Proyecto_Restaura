import type { Mensaje,MensajeInput,RespuestaMensaje,RespuestaMensajes } from '../types/Mensajes';

const API_URL = 'https://peraltaloayza.alwaysdata.net/api-restaura/mensajes';

export const fetchMensajes = async (signal?: AbortSignal): Promise<Mensaje[]> => {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Error al obtener mensajes: ${response.status} ${response.statusText}`);
  }
  const json: RespuestaMensajes = await response.json();
  return json.data;
};

export const createMensaje = async (data: MensajeInput): Promise<Mensaje> => {
  const response = await fetch(API_URL, { 
    method: "POST",
    headers: {"Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  const jsonData: RespuestaMensaje = await response.json()
  if (!response.ok) {
    throw new Error(`Error al crear un mensaje: ${response.status} ${response.statusText}`);
  }
  return jsonData.data;
}

export const updateMensaje = async ({idmensaje,data}: {idmensaje: number; data: MensajeInput}): Promise<Mensaje> => {
  const response = await fetch(`${API_URL}/${idmensaje}`, { 
    method: "PUT",
    headers: {"Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  const jsonData: RespuestaMensaje = await response.json()
  if (!response.ok) {
    throw new Error(`Error al actualizar el mensaje: ${response.status} ${response.statusText}`);
  }
  return jsonData.data;
}

export const deleteMensaje = async (idmensaje: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${idmensaje}`, { 
    method: "DELETE",
  })
  if (!response.ok) {
    throw new Error(`Error al eliminar el mensaje: ${response.status} ${response.statusText}`);
  }
}