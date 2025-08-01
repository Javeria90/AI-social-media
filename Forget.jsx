import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';

const Forget = ({ navigation }) => {

    const loginpress = () => {
        navigation.navigate("login");
    }

    const verify = () => {
        navigation.navigate("Verification");
    }
    return (
        <View style={styles.container}>

            <TouchableOpacity onPress={loginpress} style={styles.back_btn}>
                <Ionicons name="arrow-back" size={20} color="black" />
            </TouchableOpacity>

            <Image style={styles.image}
                source={{ uri: "https://sdmntprcentralus.oaiusercontent.com/files/00000000-3158-61f5-9673-6adbce7fb7c1/raw?se=2025-07-30T14%3A28%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=eaaa8e8b-be7e-5160-b2c9-99f2174ead48&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-29T18%3A51%3A45Z&ske=2025-07-30T18%3A51%3A45Z&sks=b&skv=2024-08-04&sig=aQqNUKE4zamVCEv91hOmk%2BPcgmJPes0OIIVrrgoFreI%3D" }} />
            <Text style={styles.text}>Forget Password</Text>
            <Text style={styles.txt2}>Enter your email account to reset password</Text>
            <TextInput placeholder='Enter Your Email' style={styles.placeholder_box}></TextInput>

            <Image style={styles.image2}
                source={{ uri: "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-e93c-622f-9f9a-d31bc83667ba/raw?se=2025-07-31T14%3A10%3A36Z&sp=r&sv=2024-08-04&sr=b&scid=95908924-b8d9-57bc-b79f-2e862187f143&skoid=a3412ad4-1a13-47ce-91a5-c07730964f35&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-31T13%3A07%3A24Z&ske=2025-08-01T13%3A07%3A24Z&sks=b&skv=2024-08-04&sig=Fg4EQgOEch/ZMZ5bPrnVpiYX%2BmPFjJjbpkUm/znZAZ8%3D" }} />

            <Pressable style={styles.btn} onPress={verify}>
                <Text style={styles.btn_txt}>NEXT</Text>
            </Pressable>
        </View>
    )
}

export default Forget

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
        gap: 15
    },

    image: {
        width: "150",
        height: "150",
        borderRadius: 75,
    },

    image2: {
        top: 30,
        width: "250",
        height: "250",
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


    btn: {
        backgroundColor: "#FFBE55",
        width: "80%",
        height: "45",
        borderWidth: 1,
        borderRadius: 15,
        top: 50,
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

})