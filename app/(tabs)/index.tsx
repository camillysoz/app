import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

type Paciente = {
  id: number;
  nome: string;
  idade: number;
  telefone: string;
  modalidade: string;
};

export default function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [modalidade, setModalidade] = useState("");
  const [pacientes, setPacientes] = useState<Paciente[]>([]);

  function cadastrarPaciente() {
    // validações básicas
    if (!nome || !idade) {
      Alert.alert("Erro", "Preencha nome e idade");
      return;
    }

    if (isNaN(Number(idade))) {
      Alert.alert("Erro", "Idade inválida");
      return;
    }

    const novoPaciente: Paciente = {
      id: Date.now(), // ID único
      nome: nome,
      idade: Number(idade), // conversão correta
      telefone: telefone,
      modalidade: modalidade,
    };

    setPacientes([...pacientes, novoPaciente]);

    // limpar campos
    setNome("");
    setIdade("");
    setTelefone("");
    setModalidade("");
  }

  function removerPaciente(id: number) {
    setPacientes(pacientes.filter((p) => p.id !== id));
  }

  function finalizarAtendimento() {
    Alert.alert("Finalizado", "Todos os atendimentos foram concluídos!");
    setPacientes([]); // opcional: limpa lista
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Clínica Fácil</Text>
      <Text style={styles.subtitulo}>Cadastro de Pacientes</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do paciente"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
      />

      <TextInput
        style={styles.input}
        placeholder="Modalidade: consulta, retorno ou exame"
        value={modalidade}
        onChangeText={setModalidade}
      />

      <TouchableOpacity style={styles.botao} onPress={cadastrarPaciente}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSecundario}
        onPress={finalizarAtendimento}
      >
        <Text style={styles.textoBotao}>Finalizar Atendimentos</Text>
      </TouchableOpacity>

      <Text style={styles.listaTitulo}>Pacientes cadastrados:</Text>

      <FlatList
        data={pacientes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>Idade: {item.idade}</Text>
            <Text>Telefone: {item.telefone}</Text>
            <Text>Modalidade: {item.modalidade}</Text>

            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => removerPaciente(item.id)}
            >
              <Text style={styles.textoBotao}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 55,
    backgroundColor: "#f1f5f9",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0f172a",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 16,
    color: "#475569",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  botao: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  botaoSecundario: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
  },
  listaTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
  botaoExcluir: {
    backgroundColor: "#dc2626",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
});