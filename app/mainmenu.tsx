import { Link } from "expo-router";
import { useContext } from 'react';
import { Image, StyleSheet, Text, View } from "react-native";
import { MyContext } from "./Context";



export default function Index()
{
	const {loginData, setLoginData}=useContext(MyContext);
	return (
		<View style={styles.container}>
      		<Text style={styles.subtitle}>Sesión iniciada</Text>

			<View style={styles.profileCard}>
				<Image style={styles.pfpImage} source={{ uri: loginData.pfp_url }} />
				<Text style={styles.welcome}>Bienvenid@ de vuelta</Text>
				<Text style={styles.username}>
					{loginData.firstname} {loginData.lastname}
				</Text>

				<View style={styles.infoBlock}>
					<Text style={styles.infoItem}>📧 <Text style={styles.label}>Email:</Text> {loginData.email}</Text>
					<Text style={styles.infoItem}>👤 <Text style={styles.label}>Usuario:</Text> {loginData.username}</Text>
					<Text style={styles.infoItem}>🆔 <Text style={styles.label}>ID:</Text> {loginData.id}</Text>
					<Text style={styles.infoItem}>⭐ <Text style={styles.label}>XP:</Text> {loginData.xp}</Text>
					<Text style={styles.infoItem}>💰 <Text style={styles.label}>Créditos:</Text> {loginData.credits}</Text>
				</View>
			</View>
			
			<View style={styles.actions}>
				<Link href="/credits">
					<Text style={styles.link}>Una app creada por el equipo de Blue Valhalla 🐉</Text>
				</Link>
				<Link href="/">
					<Text style={styles.logout}>Cerrar sesión</Text>
				</Link>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F24",
    alignItems: "center",
    paddingTop: 60,
  },
  headerTitle: {
    color: "#E0A75E",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    color: "#aaa",
    marginBottom: 20,
  },
  profileCard: {
    backgroundColor: "#142850",
    width: 300,
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  pfpImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  welcome: {
    color: "#F9D689",
    fontSize: 16,
  },
  username: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoBlock: {
    width: "100%",
    marginTop: 10,
  },
  infoItem: {
    color: "#fff",
    marginBottom: 5,
  },
  label: {
    fontWeight: "bold",
    color: "#E0A75E",
  },
  actions: {
    marginTop: 30,
    alignItems: "center",
  },
  link: {
    color: "#F9D689",
    marginBottom: 10,
  },
  logout: {
    color: "#FF6B6B",
    fontWeight: "bold",
  },
});