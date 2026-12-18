import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchSpMenu } from "../../services/spmenu.service";
import { useState } from "react";
import type { spMenuParams } from "../../types/spmenu";

export const useSpMenu = () => {

    const [params, setParams] = useState<spMenuParams>({
        filasPagina: 8, numeroPagina: 1, ordenarPor: "nombre", direccion: "ASC", buscar: ""
    })

    const query = useQuery({
        queryKey: ['SpMenuItem', params],
        queryFn: ({ signal }) => fetchSpMenu(params, signal),
        placeholderData: keepPreviousData
    })

    const cambiarPagina = (numeroPagina: number) =>
        setParams(prev => ({ ...prev, numeroPagina }))

    const actualizar = (cambios: Partial<spMenuParams>) =>
        setParams(prev => ({ ...prev, numeroPagina: 1, ...cambios }))

    const ordenar = (columna:string) => 
        actualizar({
            ordenarPor:columna,
            direccion:params.ordenarPor === columna && params.direccion === "ASC" ? "DESC":"ASC"
        })
    
    return {
        ...query,
        actualizar,
        params,
        cambiarPagina,
        ordenar
    }

}