import React from "react";
import {Text, View, TextInput, Image, KeyboardAvoidingView, Platform, ScrollView } from "react-native";   // NIEUW: KeyboardAvoidingView, Platform, ScrollView
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"
import { FingerprintPattern } from 'lucide-react-native';
import { useRouter } from "expo-router";
import { Pressable } from "react-native";
import { useState } from "react";

const Index = () => {
    const router = useRouter();
    // NIEUW
    const [gebruikersnaam, setGebruikersnaam] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [wachtwoord, setWachtwoord] = useState<string>("");
    const [groepscode, setGroepscode] = useState<string>("");

    return (
        <View className="flex-1 bg-canvas" >
            <Navbar page="Register"/>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={56}
            >
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
            <View className="items-center">
                <Image
                    className="w-[240px] h-[56px] mt-10"
                    resizeMode="contain"
                    source={require("./../../../assets/images/Logo-Light.png")}
                />
            </View>
            <Text className= "text-[12px] pt-6 font-semibold text-muted-light text-center">Maak je account en sluit je aan bij je groep.</Text>

            <View className="flex-1 bg-canvas px-5 pt-5 " >
                <Text className= "text-[12px] mt-3.5 font-bold text-ink">Gebruikersnaam</Text>
                <TextInput className="h-12 px-3.5 mb-[7px] mt-3.5 bg-canvas-alt border border-line rounded-field text-[15px] text-ink"
                    placeholderTextColor="#8D9BA8"
                    secureTextEntry={false}
                    autoCapitalize="none"
                    placeholder="Eren"
                    keyboardType="default"
                    value={gebruikersnaam}
                    onChangeText={setGebruikersnaam}
                />

                <Text className= "text-[12px] mt-3.5 font-bold text-ink">E-mail</Text>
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
                    placeholder="Minstens 8 tekens"
                    keyboardType="default"
                    value={wachtwoord}
                    onChangeText={setWachtwoord}
                />

                <Text className= "text-[12px] mt-3.5 font-bold text-ink">Groepscode</Text>
                <TextInput className="h-12 px-3.5 mb-[7px] mt-3.5 bg-canvas-alt border border-line rounded-field text-[15px] text-ink"
                    placeholderTextColor="#8D9BA8"
                    secureTextEntry={false}
                    autoCapitalize="characters"
                    placeholder="Bijv. ZAAL-4821"
                    keyboardType="default"
                    value={groepscode}         
                    onChangeText={setGroepscode}    
                />

                <Text className= "text-[12px] pt-2 font-semibold text-muted-light">Je krijgt de groepscode van de admin van je groep.</Text>

            </View>
            <View className="mb-8 flex-row items-center justify-center">
                <Text className="text-[13px] text-muted-light"> Heb je al een account?</Text>

                <Pressable onPress={() => router.push("/(auth)/login")}>
                    <Text className="text-[13px] font-bold text-ink"> Inloggen</Text>
                </Pressable>
            </View>
            </ScrollView>
            </KeyboardAvoidingView>
            {/* EINDE NIEUW */}
            <Footer action="Registreren"/>
        </View>
    )
}

export default Index;