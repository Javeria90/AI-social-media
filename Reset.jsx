import { Alert, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';

const Reset = ({ navigation }) => {
    const verify = () => {
        navigation.navigate("Verification");
    }
    const loginpress = () => {
        navigation.navigate("login");
    }

    return (
        <View style={styles.container}>

            <TouchableOpacity onPress={verify} style={styles.back_btn}>
                <Ionicons name="arrow-back" size={20} color="black" />
            </TouchableOpacity>

            <Image style={styles.image}
                source={{ uri: "https://sdmntprcentralus.oaiusercontent.com/files/00000000-3158-61f5-9673-6adbce7fb7c1/raw?se=2025-07-30T14%3A28%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=eaaa8e8b-be7e-5160-b2c9-99f2174ead48&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-29T18%3A51%3A45Z&ske=2025-07-30T18%3A51%3A45Z&sks=b&skv=2024-08-04&sig=aQqNUKE4zamVCEv91hOmk%2BPcgmJPes0OIIVrrgoFreI%3D" }} />
            <Text style={styles.text}>Reset Your Password</Text>
            <Text style={styles.txt2}>Set a new password to regain access to your account securely</Text>
            <TextInput placeholder='New password' style={styles.placeholder_box}></TextInput>
            <TextInput placeholder='Confirm your password' style={styles.placeholder_box}></TextInput>

            <Pressable style={styles.btn} onPress={loginpress}>
                <Text style={styles.btn_txt}>Done</Text>
            </Pressable>

        </View>
    )
}

export default Reset

const styles = StyleSheet.create({
    back_btn: {
        position: 'absolute',
        top: 30,
        left: 20,
    },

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

    btn: {
        backgroundColor: "#FFBE55",
        width: "80%",
        height: "45",
        borderWidth: 1,
        borderRadius: 15,
        top: 100,
        borderColor: "white",

    },

    btn_txt: {
        color: "white",
        fontWeight: "bold",
        left: 145,
        top: 7,
        fontSize: 20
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
    placeholder_box: {
        backgroundColor: "#ffffff",
        width: "75%",
        height: "45",
        paddingLeft: "25%",
        marginTop: 15,
        paddingTop: 7,
        borderWidth: 1,
        borderRadius: 15,
        borderColor: "#0070C0",

    },


})