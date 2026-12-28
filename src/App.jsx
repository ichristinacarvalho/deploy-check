import { FormularioTarefa } from "./components/FormularioTarefa";
import { FiltroTarefas } from "./components/FiltroTarefas";
import { ListaTarefas } from "./components/ListaTarefas";
import { ThemeProvider } from "styled-components";
import { theme } from "./styles/theme";
import { GlobalStyle } from "./styles/GlobalStyle";
import { Container, Card, Header, Title } from "./App.styles";

function App() {

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Container>
        <Card>
          <Header>
            <Title>Deploy Check</Title>
          </Header>
          <FormularioTarefa />
          <FiltroTarefas />
          <ListaTarefas />
        </Card>
      </Container>
    </ThemeProvider>
  )
}

export default App;
