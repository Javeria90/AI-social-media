import { Alert, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

const login = ({ navigation }) => {

  const loginpress = () => {
    navigation.navigate("login");
  }

  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [message, setmessage] = useState('');
  const [message1, setmessage1] = useState('');


  const signuppress = () => {
    navigation.navigate("Signup");
  }

  const back = () => {
    navigation.navigate("FirstScreen");
  }

  const forget = () => {
    navigation.navigate("Forget");
  }

  const handle = () => {
    let valid = true;
    const special = /[!@#$%^&*(),.?":{}|<>]/;
    const capitalletter = /[A-Z]/;

    if (email.trim() === '') {
      setmessage("Email is required");
      valid = false;
    }
    else if (!email.includes('@')) {
      setmessage("Email must include @");
      valid = false;
    }
    else if (!email.endsWith('gmail.com')) {
      setmessage("Email must end with gmail.com");
      valid = false;
    }
    else {
      setmessage('');
    }


    if (password.trim() === '') {
      setmessage1("Password is required");
      valid = false;
    }
    else if (password.length < 8) {
      setmessage1("Password must be at least 8 characters");
      valid = false;
    }
    else if (!special.test(password)) {
      setmessage1("Password must contain at least one special character");
      valid = false;
    }
    else if (!capitalletter.test(password)) {
      setmessage1("Password must contain at least one uppercase letter");
      valid = false;
    }
    else {
      setmessage1('');
    }

    if (valid) {
      setemail('');
      setpassword('');
      Alert.alert("Login Successfully");
      navigation.navigate("Home");
    }
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={back} style={styles.back_btn}>
        <Ionicons name="arrow-back" size={20} color="black" />
      </TouchableOpacity>

      <Image style={styles.image}
        source={{ uri: "https://sdmntprcentralus.oaiusercontent.com/files/00000000-3158-61f5-9673-6adbce7fb7c1/raw?se=2025-07-30T14%3A28%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=eaaa8e8b-be7e-5160-b2c9-99f2174ead48&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-29T18%3A51%3A45Z&ske=2025-07-30T18%3A51%3A45Z&sks=b&skv=2024-08-04&sig=aQqNUKE4zamVCEv91hOmk%2BPcgmJPes0OIIVrrgoFreI%3D" }} />
      <Text style={styles.text}>Welcome Back!</Text>
      <Text style={styles.txt2}>Log in to unlock personalized AI insights and take your social media to the next level.</Text>

      <View style={styles.container1}>

        <Pressable style={styles.activeTab} onPress={loginpress}>
          <Text style={styles.login_txt}>Login</Text>
        </Pressable>

        <Pressable style={styles.inactiveTab} onPress={signuppress}>
          <Text style={styles.signup_txt}>Signup</Text>
        </Pressable>

      </View>

      <Pressable style={styles.login}>
        <Text style={styles.txt3}><FontAwesome name="apple" size={20} color="black" />{'   '}Login with Apple</Text>
      </Pressable>

      <Pressable style={styles.login}>
        <Text style={styles.txt3}><AntDesign name="google" size={20} color="black" />{'  '}Login with Google</Text>
      </Pressable>

      <TextInput placeholder='Enter Your Email' style={styles.placeholder_box} value={email} onChangeText={setemail} keyboardType="email-address"></TextInput>
      {message !== '' && (<Text style={{ color: 'red', paddingTop: 5 }}>{message}</Text>)}
      <TextInput placeholder='Enter Your Password' style={styles.placeholder_box} value={password} onChangeText={setpassword} secureTextEntry></TextInput>
      {message1 !== '' && (<Text style={{ color: 'red', paddingTop: 7 }}>{message1}</Text>)}
      <Pressable style={styles.forgot_p} onPress={forget}>
        <Text style={styles.txt4}>Forget Password?</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={handle}>
        <Text style={styles.btn_txt}>Login</Text>
      </Pressable>

      <Text style={styles.txt5}>
        By signing up, you agree to our{' '}
        <Text style={styles.link}>Term & Condition</Text> and{' '}
        <Text style={styles.link}>Privacy policy</Text>
      </Text>
    </View>
  )
}

export default login

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white"

  },

  back_btn: {
    position: 'absolute',
    top: 30,
    left: 20,
  },

  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },

  text: {
    fontSize: 30,
    fontWeight: 600,
    color: "#0070C0",
  },

  txt2: {
    fontSize: 15,
    color: "#0070C0",
    paddingLeft: 30,
    paddingRight: 30,
    paddingTop: 15,
    textAlign: "center"

  },

  container1: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 30,
    borderBottomWidth: 1.5,
    borderColor: '#ccc',
  },


  activeTab: {

    borderBottomWidth: 3,
    borderColor: '#0070C0',
    paddingBottom: 5,
    width: '50%',
    justifyContent: "center",
    alignItems: "center"
  },

  login_txt: {
    fontWeight: 'bold',
    color: '#0070C0',
    fontSize: 18,
  },

  inactiveTab: {

    width: '50%',
    justifyContent: "center",
    alignItems: "center"
  },

  signup_txt: {

    fontWeight: 'bold',
    color: '#ccc',
    fontSize: 18,
  },

  login: {
    backgroundColor: "#ffffff",
    width: "75%",
    height: 45,
    marginLeft: 20,
    paddingLeft: "23%",
    marginTop: 15,
    paddingTop: 7,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "#0070C0",


  },

  forgot_p: {

    width: "80%",
    height: 45,
    marginLeft: 30,
    paddingLeft: "27%",
    marginTop: 5,
    paddingTop: 7,


  },


  placeholder_box: {
    backgroundColor: "#ffffff",
    width: "75%",
    height: 45,
    marginLeft: 20,
    paddingLeft: "24%",
    marginTop: 15,
    paddingTop: 7,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "#0070C0",

  },

  txt3: {
    color: "#0070C0",
  },

  txt4: {
    color: "black",
    fontWeight: "bold"
  },

  btn: {
    backgroundColor: "#FFBE55",
    width: "80%",
    height: 45,
    marginLeft: 30,
    paddingLeft: "150",
    marginTop: 15,
    paddingTop: 10,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "white"
  },

  btn_txt: {
    color: "white",
    fontWeight: "bold"
  },

  txt5: {
    fontSize: 15,
    color: "black",
    paddingLeft: 30,
    paddingRight: 30,
    paddingTop: 15,
    textAlign: "center"

  },

  link: {
    color: '#0070C0',
    textDecorationLine: 'underline',
  },

})