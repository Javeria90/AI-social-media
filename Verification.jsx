import { Alert, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Verification = ({ navigation }) => {

    const forget = () => {
        navigation.navigate("Forget");
    }

    const verify = () => {
        navigation.navigate("Verification");
    }
    const reset = () => {
        navigation.navigate("Reset");
    }

    const [code, setcode] = useState('1');
    const [code1, setcode1] = useState(' ');
    const [code2, setcode2] = useState(' ');
    const [code3, setcode3] = useState(' ');


    return (
        <View style={styles.container}>

            <TouchableOpacity onPress={forget} style={styles.back_btn}>
                <Ionicons name="arrow-back" size={20} color="black" />
            </TouchableOpacity>

            <Image style={styles.image}
                source={{ uri: "https://sdmntprcentralus.oaiusercontent.com/files/00000000-3158-61f5-9673-6adbce7fb7c1/raw?se=2025-07-30T14%3A28%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=eaaa8e8b-be7e-5160-b2c9-99f2174ead48&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-29T18%3A51%3A45Z&ske=2025-07-30T18%3A51%3A45Z&sks=b&skv=2024-08-04&sig=aQqNUKE4zamVCEv91hOmk%2BPcgmJPes0OIIVrrgoFreI%3D" }} />
            <Text style={styles.text}>Enter Verification Code</Text>
            <Text style={styles.txt2}>We have sent a code to your registered email address</Text>

            <View style={styles.container1}>
                <View style={styles.container2} >
                    <TextInput name="click" keyboardType='number-pad' value={code} onChangeText={(text) => setcode(text)}></TextInput>

                </View>
                <View style={styles.container2} >
                    <TextInput keyboardType='number-pad' value={code1} onChangeText={(text) => setcode1(text)}></TextInput>

                </View>
                <View style={styles.container2}>
                    <TextInput keyboardType='number-pad' value={code2} onChangeText={(text) => setcode2(text)}></TextInput>


                </View>
                <View style={styles.container2}>
                    <TextInput keyboardType='number-pad' value={code3} onChangeText={(text) => setcode3(text)}></TextInput>

                </View>

                <Octicons style={styles.code_txt} name="dot" size={20} color="#0070C0" />
                <Pressable onPress={verify} ><Text style={styles.code_txt} >Send code again</Text></Pressable>
            </View>




            <Pressable style={styles.btn} onPress={reset}>
                <Text style={styles.btn_txt}>NEXT</Text>
            </Pressable>

        </View>
    )
}

export default Verification

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
        gap: 20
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



    btn: {
        backgroundColor: "#FFBE55",
        width: "80%",
        height: "45",
        borderWidth: 1,
        borderRadius: 15,
        top: 150,
        borderColor: "white",

    },

    btn_txt: {
        color: "white",
        fontWeight: "bold",
        left: 145,
        top: 7,
        fontSize: 20
    },

    back_btn: {
        position: 'absolute',
        top: 30,
        left: 20,
    },

    container1: {
        flexDirection: "row",
        flexWrap: "wrap",
        width: "80%",
        height: "8%",
        gap: 21.9
    },

    container2: {
        backgroundColor: "white",
        width: "20%",
        height: "100%",
        borderWidth: 1,
        borderRadius: 4,
        justifyContent: "center",
        alignItems: "center",
        borderColor: "#0070C0",

    },

    icon: {
        color: '#ccc'
    },

    icon_txt: {
        fontWeight: "bold"
    },

    code_txt: {
        color: "#0070C0",
        left: 95,
    }

})