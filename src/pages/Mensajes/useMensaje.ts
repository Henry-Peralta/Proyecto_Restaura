import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createMensaje, deleteMensaje, fetchMensajes, updateMensaje } from "../../services/mensajes.service";

export const useMensajes = () => {
    const queryClient = useQueryClient()
    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['mensaje'],
        queryFn: ({ signal }) => fetchMensajes(signal)
    })

    const invalidar = () => queryClient.invalidateQueries({ queryKey: ["mensaje"] })

    const crearMutation = useMutation({
        mutationFn: createMensaje,
        onSuccess: invalidar
    })
    const actulizarMutation = useMutation({
        mutationFn: updateMensaje,
        onSuccess: invalidar
    })
    const eliminarMutation = useMutation({
        mutationFn: deleteMensaje,
        onSuccess: invalidar
    })

    const mensajes = Array.isArray(data) ? data : [];
    const hasMensajes = mensajes.length > 0;

    return{
        mensajes,
        cargando: isLoading,
        error: error ? error.message : null,
        hasMensajes,
        refetch,
        crearMensaje: crearMutation.mutateAsync,
        actualizaMensaje: actulizarMutation.mutateAsync,
        eliminarMensaje: eliminarMutation.mutateAsync,
        guardando: crearMutation.isPending || actulizarMutation.isPending
    }
}