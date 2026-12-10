import { useApi } from '~/composables/useApi'
import type {
    AsignarVarianteRetornableDto,
    VarianteRetornableDto
} from './types'

export async function listarVariantesRetornablesRequest(): Promise<VarianteRetornableDto[]> {
    const api = useApi()
    return api<VarianteRetornableDto[]>('/api/VarianteRetornable', {
        method: 'GET'
    })
}

export async function crearVarianteRetornableRequest(dto: AsignarVarianteRetornableDto): Promise<VarianteRetornableDto> {
    const api = useApi()
    return api<VarianteRetornableDto>('/api/VarianteRetornable/Crear', {
        method: 'POST',
        body: dto
    })
}