import { useRecoilValue, useSetRecoilState } from "recoil";
import { tarefasFiltradasSelector } from "../selectors/tarefasFiltradasSelector";
import { tarefasAtom } from "../atoms/tarefasAtom";
import {
    List,
    ListItem,
    TaskText,
    Actions,
    CompleteButton,
    RemoveButton,
    EmptyState,
} from "./ListaTarefas.styles";

export function ListaTarefas() {
    const tarefas = useRecoilValue(tarefasFiltradasSelector);
    const setTarefas = useSetRecoilState(tarefasAtom);

    function removerTarefa(id) {
        setTarefas((listaAnterior) =>
            listaAnterior.filter((tarefa) => tarefa.id !== id)
        );
    }

    function alternarConcluida(id) {
        setTarefas((listaAnterior) =>
            listaAnterior.map((tarefa) => {
                if (tarefa.id === id) {
                    return { ...tarefa, concluida: !tarefa.concluida };
                }
                return tarefa;
            })
        );
    }

    if (tarefas.length === 0) {
        return <EmptyState>Nenhuma tarefa encontrada neste filtro.</EmptyState>;
    }

    return (
        <List>
            {tarefas.map((tarefa) => (
                <ListItem $concluida={tarefa.concluida} key={tarefa.id}>
                    <TaskText $concluida={tarefa.concluida}>{tarefa.texto}</TaskText>
                    <Actions>
                        <CompleteButton
                            type="button"
                            onClick={() => alternarConcluida(tarefa.id)}
                        >
                            {tarefa.concluida ? "Desfazer" : "Concluir"}
                        </CompleteButton>
                        <RemoveButton
                            type="button"
                            onClick={() => removerTarefa(tarefa.id)}
                        >
                            Remover
                        </RemoveButton>
                    </Actions>
                </ListItem>
            ))}
        </List>
    );
}
