import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [taux, setTaux] = useState(265);
  const [euro, setEuro] = useState("");
  const [dzd, setDzd] = useState("");

  useEffect(() => {
    AsyncStorage.getItem("taux").then((value) => {
      if (value) setTaux(parseFloat(value));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("taux", taux.toString());
  }, [taux]);

  const onEuroChange = (value) => {
    setEuro(value);
    if (value === "" || taux === 0) {
      setDzd("");
      return;
    }
    const result = parseFloat(value) * taux;
    setDzd(result.toFixed(2));
  };

  const onDzdChange = (value) => {
    setDzd(value);
    if (value === "" || taux === 0) {
      setEuro("");
      return;
    }
    const result = parseFloat(value) / taux;
    setEuro(result.toFixed(2));
  };

  const inverser = () => {
    const temp = euro;
    setEuro(dzd);
    setDzd(temp);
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
        <Text style={styles.label}>Montant en €</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="0"
          value={euro}
          onChangeText={onEuroChange}
        />
      </View>

      <TouchableOpacity style={styles.swapButton} onPress={inverser}>
        <Text style={styles.swapText}>⇅ Inverser</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.label}>Montant en DA</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="0"
          value={dzd}
          onChangeText={onDzdChange}
        />
      </View>

      <Text style={styles.footer}>
        {taux === 0 ? "⚠️ Mets un taux supérieur à 0" : "💡 Taux sauvegardé automatiquement"}
      </Text>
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
    marginBottom: 10,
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
    padding: 12,
    fontSize: 18,
  },
  swapButton: {
    backgroundColor: "#238636",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginVertical: 10,
  },
  swapText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    color: "#8b949e",
    fontSize: 14,
    marginTop: 20,
    textAlign: "center",
  },
});
