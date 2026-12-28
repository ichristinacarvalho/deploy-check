import { useRecoilState } from "recoil";
import { filtroAtom } from "../atoms/filtroAtom";
import { FilterButton, FilterGroup } from "./FiltroTarefas.styles";

export function FiltroTarefas() {
    const [filtro, setFiltro] = useRecoilState(filtroAtom);

    return (
        <FilterGroup>
            <FilterButton type="button" onClick={() => setFiltro('todas')} disabled={filtro === 'todas'}>Todas</FilterButton>
            <FilterButton type="button" onClick={() => setFiltro('pendentes')} disabled={filtro === 'pendentes'}>Pendentes</FilterButton>
            <FilterButton type="button" onClick={() => setFiltro('concluidas')} disabled={filtro === 'concluidas'}>Concluídas</FilterButton>
        </FilterGroup>
    )
}