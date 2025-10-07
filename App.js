import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [taux, setTaux] = useState(265);
  const [euro, setEuro] = useState("");
  const [dzd, setDzd] = useState("");

  const convertirEnDZD = () => {
    if (euro === "") return;
    const resultat = parseFloat(euro) * taux;
    setDzd(resultat.toFixed(2));
  };

  const convertirEnEuro = () => {
    if (dzd === "") return;
    const resultat = parseFloat(dzd) / taux;
    setEuro(resultat.toFixed(2));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Amr €-DZ</Text>
      <Text style={styles.subtitle}>Convertisseur Euro ↔ Dinar Algérien</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Taux du jour (marché noir)</Text>
        <Text style={styles.taux}>1 € = {taux.toFixed(2)} DA</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={taux.toString()}
          onChangeText={(v) => setTaux(parseFloat(v) || 0)}
          placeholder="Modifier taux"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>€ → DA</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Montant en €"
          value={euro}
          onChangeText={setEuro}
        />
        <TouchableOpacity style={styles.button} onPress={convertirEnDZD}>
          <Text style={styles.buttonText}>Convertir en DZD</Text>
        </TouchableOpacity>
        {dzd !== "" && <Text style={styles.result}>Résultat : {dzd} DA</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>DA → €</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Montant en DA"
          value={dzd}
          onChangeText={setDzd}
        />
        <TouchableOpacity style={styles.button} onPress={convertirEnEuro}>
          <Text style={styles.buttonText}>Convertir en €</Text>
        </TouchableOpacity>
        {euro !== "" && <Text style={styles.result}>Résultat : {euro} €</Text>}
      </View>

      <Text style={styles.footer}>💡 Tu peux ajuster le taux selon le marché.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0d1117",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    color: "#58a6ff",
    fontWeight: "bold",
    marginTop: 40,
  },
  subtitle: {
    color: "#c9d1d9",
    fontSize: 16,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#161b22",
    padding: 20,
    borderRadius: 16,
    width: "100%",
    marginBottom: 20,
  },
  label: {
    color: "#c9d1d9",
    fontSize: 16,
    marginBottom: 8,
  },
  taux: {
    color: "#3fb950",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#0d1117",
    color: "#fff",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#238636",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  result: {
    color: "#58a6ff",
    fontSize: 16,
    marginTop: 10,
  },
  footer: {
    color: "#8b949e",
    fontSize: 14,
    marginTop: 10,
    textAlign: "center",
  },
});
