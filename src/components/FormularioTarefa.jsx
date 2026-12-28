import { useState } from "react";
import { useSetRecoilState } from "recoil";
import { tarefasAtom } from "../atoms/tarefasAtom";
import { Form, Input, Button } from "./FormularioTarefa.styles";

export function FormularioTarefa() {
    const [texto, setTexto] = useState('');
    const setTarefas = useSetRecoilState(tarefasAtom);

    function handleSubmit(e) {
        e.preventDefault();
        const textoLimpo = texto.trim();

        if (!textoLimpo) {
            return;
        }

        const novaTarefa = {
            id: Date.now(),
            texto: textoLimpo,
            concluida: false
        }
        setTarefas( (listaAnterior) => [...listaAnterior, novaTarefa]);
        setTexto("");
    }

    return (
        <Form onSubmit={handleSubmit}>
            <Input
                type="text"
                placeholder="Ex: Rodar npm run build sem erros..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)} />

            <Button type="submit">Adicionar</Button>
        </Form>
    )
}