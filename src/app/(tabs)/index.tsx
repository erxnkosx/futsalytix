import { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Clock, Calendar, ChevronRight, ArrowRight } from "lucide-react-native";
import { router } from "expo-router";
import Navbar from "../../components/Navbar";

interface Wedstrijd {
    id: number;
    datum: string;
    scoreWit: number;
    scoreZwart: number;
}

const wedstrijden: Wedstrijd[] = [
    { id: 1, datum: "2025-02-22", scoreWit: 7, scoreZwart: 5 },
    { id: 2, datum: "2025-02-15", scoreWit: 4, scoreZwart: 6 },
    { id: 3, datum: "2025-02-08", scoreWit: 8, scoreZwart: 8 },
    { id: 4, datum: "2025-01-25", scoreWit: 6, scoreZwart: 3 },
];

const maanden = ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"];
const maandenKort = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

type Periode = "Week" | "Maand" | "Jaar";

const Wedstrijden = () => {
    const [periode, setPeriode] = useState<Periode>("Maand");

    const groepen: { titel: string; items: Wedstrijd[] }[] = [];
    for (const wedstrijd of wedstrijden) {
        const datum = new Date(wedstrijd.datum);
        const titel = periode === "Jaar"
            ? datum.getFullYear().toString()
            : maanden[datum.getMonth()];
        const groep = groepen.find(g => g.titel === titel);
        if (groep) {
            groep.items.push(wedstrijd);
        } else {
            groepen.push({ titel, items: [wedstrijd] });
        }
    }

    return (
        <View className="flex-1 bg-canvas">
            <Navbar page="Wedstrijden" onAdd={() => router.push("/wedstrijd-toevoegen")} />

            <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
                <View className="bg-ink rounded-card p-5">
                    <Text className="text-[11px] font-bold text-lime tracking-widest">VOLGENDE MATCH</Text>
                    <Text className="text-[26px] font-bold text-surface mt-2">Zaterdag 17 oktober</Text>

                    <View className="flex-row items-center gap-2 mt-3">
                        <Clock size={16} color="#FFFFFF" />
                        <Text className="text-[14px] text-muted-light">19:00</Text>
                        <Text className="text-[14px] text-muted-light ml-3">Sporthal Puurs Sint-Amands</Text>
                    </View>

                    <View className="flex-row items-center mt-5">
                        {["M", "E", "K"].map((letter, index) => (
                            <View
                                key={letter}
                                className={`w-8 h-8 rounded-full bg-canvas-alt border-2 border-ink items-center justify-center ${index > 0 ? "-ml-2" : ""}`}
                            >
                                <Text className="text-[11px] font-bold text-ink">{letter}</Text>
                            </View>
                        ))}
                        <Text className="text-[13px] font-bold text-surface ml-3">10 van 25 spelers aangemeld</Text>
                    </View>

                    <View className="flex-row gap-3 mt-5">
                        <Pressable
                            onPress={() => router.push("/teams-verdelen")}
                            className="flex-1 h-14 bg-lime rounded-button items-center justify-center"
                        >
                            <Text className="text-[16px] font-bold text-ink">Teams verdelen</Text>
                        </Pressable>
                        <Pressable className="w-14 h-14 bg-surface rounded-button items-center justify-center">
                            <Calendar size={20} color="#0B0F14" />
                        </Pressable>
                    </View>

                    <View className="flex-row items-center justify-between mt-4">
                        <Text className="text-[13px] text-muted-light">Zaal nog niet gereserveerd</Text>
                        <Pressable className="flex-row items-center gap-1">
                            <Text className="text-[13px] font-bold text-lime">Zaal reserveren</Text>
                            <ArrowRight size={14} color="#C6FF00" />
                        </Pressable>
                    </View>
                </View>

                <View className="flex-row bg-canvas-alt rounded-field p-1">
                    {(["Week", "Maand", "Jaar"] as Periode[]).map(optie => (
                        <Pressable
                            key={optie}
                            onPress={() => setPeriode(optie)}
                            className={`flex-1 h-12 items-center justify-center rounded-field ${periode === optie ? "bg-ink" : ""}`}
                        >
                            <Text className={`text-[15px] font-bold ${periode === optie ? "text-surface" : "text-muted"}`}>
                                {optie}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {groepen.map(groep => (
                    <View key={groep.titel} className="gap-3">
                        <Text className="text-[18px] font-bold text-ink">{groep.titel}</Text>
                        <View className="bg-surface border border-line rounded-card overflow-hidden">
                            {groep.items.map(wedstrijd => {
                                const datum = new Date(wedstrijd.datum);
                                return (
                                    <Pressable
                                        key={wedstrijd.id}
                                        className="flex-row items-center px-5 h-[76px] border-b border-line"
                                    >
                                        <Text className="flex-1 text-[15px] font-bold text-ink">
                                            {datum.getDate()} {maandenKort[datum.getMonth()]}
                                        </Text>
                                        <View className="w-14 h-12 bg-lime rounded-button items-center justify-center">
                                            <Text className="text-[16px] font-bold text-ink">{wedstrijd.scoreWit}</Text>
                                        </View>
                                        <View className="w-14 h-12 border-2 border-ink rounded-button items-center justify-center ml-3">
                                            <Text className="text-[16px] font-bold text-ink">{wedstrijd.scoreZwart}</Text>
                                        </View>
                                        <ChevronRight size={20} color="#0B0F14" style={{ marginLeft: 16 }} />
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

export default Wedstrijden;