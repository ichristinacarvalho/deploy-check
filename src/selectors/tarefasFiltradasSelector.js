import { selector } from "recoil";
import { tarefasAtom } from '../atoms/tarefasAtom.js';
import { filtroAtom } from '../atoms/filtroAtom.js';

export const tarefasFiltradasSelector = selector({
    key: 'tarefasFiltradas',
    get: ({ get }) => {
        const filtro = get(filtroAtom);
        const tarefas = get(tarefasAtom);

        if (filtro === 'concluidas') {
            return tarefas.filter( (tarefa) => tarefa.concluida);
        } else if (filtro === 'pendentes') {
            return tarefas.filter( (tarefa) => !tarefa.concluida);
        } else {
            return tarefas;
        }
    }
})