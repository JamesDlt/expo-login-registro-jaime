import { StyleSheet, Text, View } from "react-native";

export default function Index()
{

	return (
		<View style={styles.container}>
			<Text style={styles.text}>Equipo [Blue Valhalla] 🐉</Text>
			<Text style={styles.text}>Jaime De la Torre Valdiosera</Text>
			<Text style={styles.text}>Daniel Méndez Cervantes</Text>
		</View>
	)
}

const styles=StyleSheet.create({
	container:{
		flex: 1,
		backgroundColor: "#0A0F24",
		justifyContent: "center",
		alignItems: "center",
	},

	text: {
		fontWeight: "bold",
		color: "#E0A75E",
  	},
});


