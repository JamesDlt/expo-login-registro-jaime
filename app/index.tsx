import { Endpoints } from "@/constants/Endpoints";
import * as Crypto from 'expo-crypto';
import { useFonts } from "expo-font";
import { router } from "expo-router";
import { useContext, useState } from 'react';
import {
	Image,
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	View,
} from "react-native";
import { MyContext } from "./Context";
import IconRobot from './robot';
const dragonImg = require("../assets/images/dragon.png")

/*
	Aplicación para demostrar la implementación de una pantalla de login usando fetch y una API que espera FormData.

	Recursos de Aprendizaje:
		https://docs.expo.dev/develop/user-interface/fonts/
		https://reactsvgicons.com/react-svg-icons-guide
		https://docs.expo.dev/router/introduction/
		https://docs.expo.dev/router/navigating-pages/
		https://react.dev/learn/passing-data-deeply-with-context
*/

export default function Index() {

	const [loaded, error] = useFonts({
		'poppins': require('../assets/fonts/PoppinsSemiBold.ttf'),
	  });
	const [userValue, setUserValue] = useState('');
	const [passValue, setPassValue] = useState('');
	const [failedLogin, setFailedLogin]= useState(false);
	const {loginData, setLoginData}=useContext(MyContext);

	const onButtonLogin = async ()=>
	{
		console.log('logging in!');
		//hacer la peticion de login
		//console.log(Endpoints.LOGIN);
		const digest = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,
			passValue);

		const form = new FormData();
		form.append('token','code37');  //la API espera una llave cuyo valor es arbitrariamente code37
		form.append('user',userValue);
		form.append('pass', digest);

		fetch( Endpoints.LOGIN , {
			method:'POST',
			body:form
		})
		.then( response=>response.json())
		.then( data => {console.log(data) 
			if(!data.error && data.id)
			{
				setLoginData(data);
				router.replace('/mainmenu');
			}
			else
			{
				setFailedLogin(true);
			}
		})
		.catch( err=>{console.log(err)});
	}

	const onButtonRegister = async ()=>
	{
		console.log('Por implementar :)');
	}

  return (
	<View style={styles.container}>
		<View style={styles.loginCard}>
			<Image source={dragonImg} style={styles.logo} resizeMode="contain" />
			<Text style={styles.title}>Blue Valhalla</Text>
			<Text style={styles.subtitle}>¡Bienvenid@!</Text>
			<View style={styles.inputfieldlabel}>
				<Text style={{ color: "#E0A75E", fontWeight: "bold" }}>Usuario</Text>
				<TextInput style={styles.input} onChangeText={setUserValue}></TextInput>
			</View>
			<View style={styles.inputfieldlabel}>
				<Text style={{ color: "#E0A75E", fontWeight: "bold" }}>Contraseña</Text>
				<TextInput style={styles.input} onChangeText={setPassValue} secureTextEntry></TextInput>
			</View>

			{failedLogin ? (<Text style={styles.error}>Usuario o contraseña incorrectos</Text>) : null}

			<Pressable style={styles.botonconlogo} onPress={onButtonLogin}>
				<IconRobot width="24" height="24" />
				<Text style={styles.botonTexto}>Iniciar Sesión</Text>
			</Pressable>

			<Text style={{ color: "#fff", fontWeight: "bold", marginTop: 8 }}>
				¿No tienes una cuenta?
			</Text>

			<Pressable style={styles.botonconlogo} onPress={onButtonRegister}>
				<IconRobot width="24" height="24" />
				<Text style={styles.botonTexto}>Regístrate</Text>
			</Pressable>
		</View>
	</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F24",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
  },
  
  logo: {
	width: 150,
	height: 150,
	marginBottom: 12,
  },

  title: {
    fontFamily: "poppins",
    fontSize: 36,
    color: "#E0A75E",
    fontWeight: "bold",
    marginBottom: 5,
  },

  subtitle: {
    fontFamily: "poppins",
    fontSize: 18,
    color: "#aaa",
    marginBottom: 20,
  },

  loginCard: {
    backgroundColor: "#0A0F24",
    width: 330,
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    // shadowColor: "#000",
    // shadowOpacity: 0.3,
    // shadowOffset: { width: 0, height: 4 },
    // shadowRadius: 6,
  },

  inputfieldlabel: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 8,
  },

  input: {
    height: 40,
    width: 160,
    marginLeft: 10,
    borderWidth: 1,
    borderColor: "#E0A75E",
    borderRadius: 6,
    paddingHorizontal: 10,
    color: "#fff",
    backgroundColor: "#1a335c",
  },

  botonconlogo: {
    backgroundColor: "#F9D689",
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 8,
    borderColor: "#000",
    borderWidth: 2,
    width: 180,
    marginVertical: 10,
    justifyContent: "center",
    gap: 10,
  },

  botonTexto: {
    fontFamily: "poppins",
    color: "#000",
    fontWeight: "600",
  },

  error: {
    padding: 5,
    color: "#FF6B6B",
    fontWeight: "bold",
    textAlign: "center",
  },
});