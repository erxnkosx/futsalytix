import React from "react";
import {Text, View, TextInput, Image, KeyboardAvoidingView, Platform } from "react-native";   // NIEUW: KeyboardAvoidingView, Platform
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import { FingerprintPattern } from 'lucide-react-native';
import { useState } from "react";
import { Pressable } from "react-native"; 
import VingerAfdrukPopup from "../../components/VingerAfdrukPopup";
import { useRouter } from "expo-router";

const Index = () => {
    const router = useRouter();
    const [showFingerprint, setShowFingerprint] = useState(false);
    const [email, setEmail] = useState<string>("");
    const [wachtwoord, setWachtwoord] = useState<string>("");

    return (
        <View className="flex-1 bg-canvas" >
            <Navbar page="Login" />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={56}
            >
            <View className="items-center">
                <Image
                    className="w-[240px] h-[56px] mt-10"
                    resizeMode="contain"
                    source={require("./../../../assets/images/Logo-Light.png")}
                />
            </View>
            <Text className= "text-[12px] pt-6 font-semibold text-muted-light text-center">Log in om je groep te zien</Text>

            <View className="flex-1 bg-canvas px-5 pt-5 " >
                <Text className= "text-[12px] font-bold text-ink">E-mail</Text>
                <TextInput className="h-12 px-3.5 mb-[7px] mt-3.5 bg-canvas-alt border border-line rounded-field text-[15px] text-ink"
                    placeholderTextColor="#8D9BA8"
                    secureTextEntry={false}
                    autoCapitalize="none"
                    placeholder="naam@voorbeeld.be"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />
                <Text className= "text-[12px] mt-3.5 font-bold text-ink">Wachtwoord</Text>
                <TextInput className="h-12 px-3.5 mb-[7px] mt-3.5 bg-canvas-alt border border-line rounded-field text-[15px] text-ink"
                    placeholderTextColor="#8D9BA8"
                    secureTextEntry={true}
                    autoCapitalize="none"
                    placeholder="••••••••"
                    keyboardType="default"
                    value={wachtwoord}
                    onChangeText={setWachtwoord}    
                />
                <Text className= "text-[12px] pt-6 font-semibold text-muted-light text-center">of</Text>

                <Pressable
                    onPress={() => setShowFingerprint(true)}
                    className="bg-white mt-5 h-12 flex-row items-center justify-center gap-2 border border-line rounded-button"
                >
                    <FingerprintPattern size={20} color="#0B0F14" />
                    <Text className="text-[14px] font-semibold text-ink text-center">Inloggen met vingerafdruk</Text>
                </Pressable>

            </View>
            <View className="mb-8 flex-row items-center justify-center">
                <Text className="text-[13px] text-muted-light">Nog geen account?</Text>

                <Pressable onPress={() => router.push("/(auth)/register")}>
                    <Text className="text-[13px] font-bold text-ink"> Registreren</Text>
                </Pressable>
            </View>
            </KeyboardAvoidingView>
            <Footer action="Inloggen" />

            <VingerAfdrukPopup
                visible={showFingerprint}
                onClose={() => setShowFingerprint(false)}
            />
        </View>
    )
}

export default Index;