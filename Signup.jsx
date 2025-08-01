import { Alert,Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';

const Signup = ({ navigation }) => {

  const loginpress = () => {
    navigation.navigate("login");
  }

  const signuppress = () => {
    navigation.navigate("Signup");
  }

  const back = () => {
    navigation.navigate("FirstScreen");
  }

  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const [conf_password, setconf_password] = useState('');
  const [message, setmessage] = useState('');
  const [message1, setmessage1] = useState('');
  const [message2, setmessage2] = useState('');
  const [name,setname] = useState('');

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

    if(password !== conf_password){
      setmessage2("Password does not match");
      valid = false;
    }
    else {
      setmessage2('');
    }

    if (valid) {
      setemail('');
      setname('');
      setconf_password('');
      setpassword('');
      Alert.alert("Sign Up Successfully");
      navigation.navigate("login");
    }

  }
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={back} style={styles.back_btn}>
        <Ionicons name="arrow-back" size={20} color="black" />
      </TouchableOpacity>

      <Image style={styles.image}
        source={{ uri: "https://sdmntprcentralus.oaiusercontent.com/files/00000000-3158-61f5-9673-6adbce7fb7c1/raw?se=2025-07-30T14%3A28%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=eaaa8e8b-be7e-5160-b2c9-99f2174ead48&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-29T18%3A51%3A45Z&ske=2025-07-30T18%3A51%3A45Z&sks=b&skv=2024-08-04&sig=aQqNUKE4zamVCEv91hOmk%2BPcgmJPes0OIIVrrgoFreI%3D" }} />
      <Text style={styles.text}>Join the Revolution</Text>
      <Text style={styles.txt2}>Sign up and let AI help you create content that connects, engages, and inspires.</Text>

      <View style={styles.container1}>

        <Pressable style={styles.activeTab} onPress={loginpress}>
          <Text style={styles.login_txt}>Login</Text>
        </Pressable>

        <Pressable style={styles.inactiveTab} onPress={signuppress}>
          <Text style={styles.signup_txt}>Signup</Text>
        </Pressable>

      </View>


      <TextInput placeholder='Enter Your Name' style={styles.placeholder_box} value={name} onChangeText={setname} keyboardType="name-phone-pad"></TextInput>
      <TextInput placeholder='Enter Your Email' style={styles.placeholder_box} value={email} onChangeText={setemail} keyboardType="email-address" />
      {message !== '' && (<Text style={{ color: 'red'}}>{message}</Text>)}

      <TextInput placeholder='Enter Your Password' style={styles.placeholder_box} value={password} onChangeText={setpassword} secureTextEntry />
      {message1 !== '' && (<Text style={{ color: 'red'}}>{message1}</Text>)}
      <TextInput placeholder='Confirm Your Password' style={styles.placeholder_box} value={conf_password} onChangeText={setconf_password} secureTextEntry></TextInput>
      {message2 !== '' && (<Text style={{ color: 'red'}}>{message2}</Text>)}


      <TouchableOpacity style={styles.btn} onPress={handle}>
        <Text style={styles.btn_txt}>Sign Up</Text>
      </TouchableOpacity>


    </View>
  )
}

export default Signup

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    gap: 9,

  },

  back_btn: {
    position: 'absolute',
    top: 30,
    left: 20,
  },

  image: {
    width: "150",
    height: "150",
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


    paddingBottom: 5,
    width: '50%',
    justifyContent: "center",
    alignItems: "center"

  },

  login_txt: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#ccc',
  },

  inactiveTab: {
    borderBottomWidth: 3,
    borderColor: '#0070C0',
    width: '50%',
    justifyContent: "center",
    alignItems: "center"

  },

  signup_txt: {

    fontWeight: 'bold',
    color: '#0070C0',
    fontSize: 18,
  },

  placeholder_box: {
    backgroundColor: "#ffffff",
    width: "75%",
    height: "45",
    marginLeft: 20,
    paddingLeft: "24%",
    marginTop: 15,
    paddingTop: 7,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "#0070C0",

  },



  btn: {
    backgroundColor: "#FFBE55",
    width: "80%",
    height: "45",
    marginLeft: 30,
    paddingLeft: "150",
    marginTop: 15,
    paddingTop: 10,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: "white",
  },

  btn_txt: {
    color: "white",
    fontWeight: "bold",
    right: 10,
  },



})