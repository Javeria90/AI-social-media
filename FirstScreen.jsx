import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';


const FirstScreen = ({ navigation }) => {

    const loginpress = () => {
        navigation.navigate("login");
    }

    const signuppress = () => {
        navigation.navigate("Signup");
    }

    return (
        <View style={styles.container}>

            <Image style={styles.image}
                source={{ uri: "https://sdmntprcentralus.oaiusercontent.com/files/00000000-3158-61f5-9673-6adbce7fb7c1/raw?se=2025-07-30T14%3A28%3A49Z&sp=r&sv=2024-08-04&sr=b&scid=eaaa8e8b-be7e-5160-b2c9-99f2174ead48&skoid=e9d2f8b1-028a-4cff-8eb1-d0e66fbefcca&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-07-29T18%3A51%3A45Z&ske=2025-07-30T18%3A51%3A45Z&sks=b&skv=2024-08-04&sig=aQqNUKE4zamVCEv91hOmk%2BPcgmJPes0OIIVrrgoFreI%3D" }} />
            <Text style={styles.text}>AI POST CRAFT</Text>
            <Text style={styles.txt2}>Ai social Media Posts Generate</Text>

            <Pressable style={[styles.login_btn, styles.centerContent]} onPress={loginpress}>
                <Text style={styles.login_btn_txt}>Login</Text>
            </Pressable>

            <Pressable style={[styles.signup_btn, styles.centerContent]} onPress={signuppress}>
                <Text style={styles.signup_btn_txt}>Sign Up</Text>
            </Pressable>

            <View style={styles.container2}>

                <View style={[styles.view1, styles.centerContent]}>
                    <FontAwesome5 name="robot" size={20} color="black" />
                    <Text style={styles.view1_txt}>Ai Caption</Text>
                </View>

                <View style={[styles.view1, styles.centerContent]}>
                    <Entypo name="mobile" size={20} color="black" />
                    <Text style={styles.view1_txt}>Multiple Platform</Text>
                </View>

                <View style={[styles.view1, styles.centerContent]}>
                    <FontAwesome5 name="clock" size={20} color="black" />
                    <Text style={styles.view1_txt}>Smart Scheduling</Text>
                </View>


                <View style={[styles.view1, styles.centerContent]}>
                    <Feather name="trending-up" size={20} color="black" />
                    <Text style={styles.view1_txt}>Trending Topics</Text>
                </View>

            </View>

        </View>
    )
}

export default FirstScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30,
        backgroundColor:"white"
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
        fontSize: 20,
        color: "#0070C0",

    },

    login_btn: {

        width: "85%",
        height: "6%",
        backgroundColor: "#FFBE55",
        borderWidth: 1,
        borderRadius: 20,

    },

    login_btn_txt: {
        color: "#ffffff",

        fontSize: 25,
        fontWeight: 600
    },

    signup_btn: {
        width: "85%",
        height: "6%",
        backgroundColor: "#FFBE55",
        borderWidth: 1,
        borderRadius: 20,
    },

    signup_btn_txt: {
        color: "#ffffff",
        fontSize: 25,
        fontWeight: 600
    },

    container2: {
        flexDirection: "row",
        flexWrap: 'wrap',
        justifyContent: "center",
        gap: 20,
        columnGap: 40,
    },

    view1: {
        backgroundColor: "#FFBE55",
        width: 150,
        height: 100,
        borderWidth: 1,
        borderRadius: 20,

    },

    centerContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },

    view1_txt: {
        color: "#ffffff",
        paddingTop:15,
        
    },


})