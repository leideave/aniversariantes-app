import { useEffect, useState } from "react";

import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import {
  addDoc,
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../../firebaseConfig";

export default function HomeScreen() {

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [aniversario, setAniversario] = useState("");
  const [polo, setPolo] = useState("");

  const [aniversariantesHoje, setAniversariantesHoje] = useState<any[]>([]);
  const [aniversariantesMes, setAniversariantesMes] = useState<any[]>([]);

  async function carregarAlunos() {

    try {

      const querySnapshot = await getDocs(
        collection(db, "alunos")
      );

      const lista: any[] = [];

      querySnapshot.forEach((doc) => {
        lista.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      verificarAniversariantes(lista);

    } catch (error) {
      console.log(error);
    }
  }

  function verificarAniversariantes(lista: any[]) {

    const hoje = new Date();

    const diaAtual = String(
      hoje.getDate()
    ).padStart(2, "0");

    const mesAtual = String(
      hoje.getMonth() + 1
    ).padStart(2, "0");

    const dataHoje = `${diaAtual}/${mesAtual}`;

    // aniversariantes do dia
    const hojeLista = lista.filter((aluno) => {

      if (!aluno.aniversario) return false;

      return aluno.aniversario === dataHoje;
    });

    setAniversariantesHoje(hojeLista);

    // aniversariantes do mês
    const mesLista = lista.filter((aluno) => {

      if (!aluno.aniversario) return false;

      const partes = aluno.aniversario.split("/");

      if (partes.length !== 2) return false;

      const mesAluno = partes[1];

      return mesAluno === mesAtual;
    });

    setAniversariantesMes(mesLista);
  }

  useEffect(() => {

    carregarAlunos();

    const intervalo = setInterval(() => {
      carregarAlunos();
    }, 5000);

    return () => clearInterval(intervalo);

  }, []);

  async function salvarAluno() {

    if (
      !nome ||
      !telefone ||
      !aniversario ||
      !polo
    ) {
      Alert.alert("Preencha todos os campos");
      return;
    }

    try {

      await addDoc(collection(db, "alunos"), {
        nome: nome,
        telefone: telefone,
        aniversario: aniversario,
        polo: polo,
      });

      Alert.alert("Aluno cadastrado com sucesso!");

      carregarAlunos();

      setNome("");
      setTelefone("");
      setAniversario("");
      setPolo("");

    } catch (error) {

      Alert.alert("Erro ao salvar aluno");

      console.log(error);
    }
  }

  function abrirWhatsapp(
    telefone: string,
    nome: string
  ) {

    const mensagem =
      `Feliz aniversário ${nome}! 🎉🎂`;

    const url =
      `https://wa.me/55${telefone}?text=${encodeURIComponent(mensagem)}`;

    Linking.openURL(url);
  }

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.titulo}>
        🎉 Cadastro de Alunos
      </Text>

      <TextInput
        placeholder="Nome do aluno"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="WhatsApp com DDD"
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
      />

      <TextInput
        placeholder="Aniversário (13/05)"
        style={styles.input}
        value={aniversario}
        onChangeText={setAniversario}
      />

      {/* CAMPO POLO */}
      <TextInput
        placeholder="Digite o nome do Polo"
        style={styles.input}
        value={polo}
        onChangeText={setPolo}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarAluno}
      >
        <Text style={styles.botaoTexto}>
          Salvar Aluno
        </Text>
      </TouchableOpacity>

      <Text style={styles.subtitulo}>
        🎂 Aniversariantes de Hoje
      </Text>

      {aniversariantesHoje.length === 0 && (
        <Text style={styles.semAniversario}>
          Nenhum aniversariante hoje
        </Text>
      )}

      {aniversariantesHoje.map((aluno) => (

        <View
          key={aluno.id + "-hoje"}
          style={styles.cardAniversario}
        >

          <Text style={styles.textoAniversario}>
            🎉 {aluno.nome}
          </Text>

          <Text style={styles.info}>
            📅 {aluno.aniversario}
          </Text>

          {/* MOSTRAR O POLO */}
          <Text style={styles.info}>
            📍 Polo: {aluno.polo}
          </Text>

          <TouchableOpacity
            style={styles.botaoWhatsapp}
            onPress={() =>
              abrirWhatsapp(
                aluno.telefone,
                aluno.nome
              )
            }
          >
            <Text style={styles.botaoTexto}>
              Enviar WhatsApp
            </Text>
          </TouchableOpacity>

        </View>

      ))}

      <Text style={styles.subtitulo}>
        🎈 Aniversariantes do Mês
      </Text>

      {aniversariantesMes.length === 0 && (
        <Text style={styles.semAniversario}>
          Nenhum aniversariante neste mês
        </Text>
      )}

      {aniversariantesMes.map((aluno) => (

        <View
          key={aluno.id + "-mes"}
          style={styles.cardAluno}
        >

          <Text style={styles.nomeAluno}>
            {aluno.nome}
          </Text>

          <Text style={styles.info}>
            📅 {aluno.aniversario}
          </Text>

          {/* MOSTRAR O POLO */}
          <Text style={styles.info}>
            📍 Polo: {aluno.polo}
          </Text>

        </View>

      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
    paddingTop: 60,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 18,
  },

  botao: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  botaoTexto: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },

  subtitulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 20,
  },

  cardAluno: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  nomeAluno: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },

  info: {
    fontSize: 16,
    marginBottom: 5,
  },

  cardAniversario: {
    backgroundColor: "#d4edda",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  textoAniversario: {
    fontSize: 22,
    fontWeight: "bold",
    color: "green",
    marginBottom: 10,
  },

  semAniversario: {
    fontSize: 16,
    color: "gray",
  },

  botaoWhatsapp: {
    backgroundColor: "#25D366",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

});