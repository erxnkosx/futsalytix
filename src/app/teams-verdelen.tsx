import { useState, useEffect, useRef } from "react";
import { View, Text, ScrollView, Platform } from "react-native";
import { router } from "expo-router";
import { Accelerometer } from "expo-sensors";
import * as Haptics from "expo-haptics";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface Teams {
    lime: string[];
    wit: string[];
}

const aanwezig: string[] = ["Mucahit", "Enbiya", "Kerem", "Eren", "Zeyd", "Burak", "Halil", "Galip", "Talha", "Abdul"];

const verdeelTeams = (spelers: string[]): Teams => {
    const geschud = [...spelers];
    for (let i = geschud.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [geschud[i], geschud[j]] = [geschud[j], geschud[i]];
    }
    const helft = Math.ceil(geschud.length / 2);
    return { lime: geschud.slice(0, helft), wit: geschud.slice(helft) };
};

interface TeamKaartProps {
    naam: string;
    spelers: string[];
    lime: boolean;
}

const TeamKaart = ({ naam, spelers, lime }: TeamKaartProps) => {
    return (
        <View className={`flex-1 rounded-card p-5 border-[1.5px] ${lime ? "bg-lime-tint border-lime-dark" : "bg-surface border-ink"}`}>
            <View className={`w-4 h-4 rounded-[4px] border ${lime ? "bg-lime border-lime-dark" : "bg-surface border-line"}`} />
            <Text className="text-[16px] font-bold text-ink mt-4 mb-2">{naam}</Text>
            {spelers.map((speler, index) => (
                <View
                    key={speler}
                    className={`flex-row items-center gap-3 h-14 ${index < spelers.length - 1 ? "border-b border-line" : ""}`}
                >
                    <View className={`w-7 h-7 rounded-chip items-center justify-center ${lime ? "bg-surface" : ""}`}>
                        <Text className="text-[11px] font-semibold text-muted">{index + 1}</Text>
                    </View>
                    <Text className="text-[15px] font-bold text-ink">{speler}</Text>
                </View>
            ))}
        </View>
    );
};

const TeamsVerdelen = () => {
    const [teams, setTeams] = useState<Teams>(verdeelTeams(aanwezig));
    const laatsteSchud = useRef<number>(0);

    const schud = () => {
        setTeams(verdeelTeams(aanwezig));
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    };

    useEffect(() => {
        if (Platform.OS === "web") return;

        Accelerometer.setUpdateInterval(100);

        const subscription = Accelerometer.addListener(({ x, y, z }) => {
            const kracht = Math.sqrt(x * x + y * y + z * z);
            const nu = Date.now();
            if (kracht > 1.8 && nu - laatsteSchud.current > 1000) {
                laatsteSchud.current = nu;
                schud();
            }
        });

        return () => subscription.remove();
    }, []);

    return (
        <View className="flex-1 bg-canvas">
            <Navbar page="Teams verdelen" back />

            <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, gap: 20 }}>
                <View className="items-center">
                    <Text className="text-[24px] font-bold text-ink">Zaterdag 1 maart</Text>
                    <Text className="text-[13px] text-muted mt-1">
                        {aanwezig.length} spelers · {teams.lime.length} tegen {teams.wit.length}
                    </Text>
                </View>

                <View className="flex-row gap-3">
                    <TeamKaart naam="Team Lime" spelers={teams.lime} lime={true} />
                    <TeamKaart naam="Team Wit" spelers={teams.wit} lime={false} />
                </View>

                <Text className="text-[13px] text-muted-light text-center">Schud je telefoon om opnieuw te verdelen</Text>
            </ScrollView>

            <Footer
                action="Bevestigen"
                onPress={() => router.back()}
                secondaryAction="Opnieuw schudden"
                onSecondaryPress={schud}
            />
        </View>
    );
};

export default TeamsVerdelen;