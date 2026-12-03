import { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Plus, Check, Calendar, Square } from "lucide-react-native";
import * as ExpoCalendar from "expo-calendar";
import Navbar from "../components/Navbar";
import AgendaPopup from "../components/AgendaPopup";

interface Speler {
    naam: string;
    goals: number;
}

interface Wedstrijd {
    datum: string;
    tijd: string;
    zaal: string;
    teamLime: Speler[];
    teamWit: Speler[];
}

type Stem = "ja" | "nee" | null;

const wedstrijd: Wedstrijd = {
    datum: "Zaterdag 22 februari",
    tijd: "19:00",
    zaal: "Sporthal Puurs Sint-Amands",
    teamLime: [
        { naam: "Mucahit", goals: 3 },
        { naam: "Kerem", goals: 2 },
        { naam: "Zeyd", goals: 1 },
        { naam: "Galip", goals: 1 },
        { naam: "Talha", goals: 0 },
    ],
    teamWit: [
        { naam: "Enbiya", goals: 2 },
        { naam: "Eren", goals: 2 },
        { naam: "Burak", goals: 1 },
        { naam: "Halil", goals: 0 },
        { naam: "Emre S", goals: 0 },
    ],
};

// Stemmen van de andere spelers (zonder jouw stem)
const andereJa = 5;
const andereNee = 4;

const totaalGoals = (spelers: Speler[]) => {
    return spelers.reduce((som, speler) => som + speler.goals, 0);
};

interface TeamKaartProps {
    titel: string;
    spelers: Speler[];
    lime?: boolean;
}

const TeamKaart = ({ titel, spelers, lime = false }: TeamKaartProps) => {
    return (
        <View className={`flex-1 border-2 rounded-card px-4 py-3 ${lime ? "bg-lime-tint border-lime-dark" : "bg-surface border-ink"}`}>
            <View className="flex-row justify-between mb-1">
                <Text className="text-[11px] font-bold text-muted tracking-widest">{titel}</Text>
                <Text className="text-[11px] font-bold text-muted tracking-widest">GOALS</Text>
            </View>
            {spelers.map((speler, index) => (
                <View
                    key={speler.naam}
                    className={`flex-row justify-between py-2.5 ${index < spelers.length - 1 ? "border-b border-line" : ""}`}
                >
                    <Text className="text-[14px] font-semibold text-ink">{speler.naam}</Text>
                    <Text className="text-[14px] font-bold text-ink">{speler.goals}</Text>
                </View>
            ))}
        </View>
    );
};

interface PlusKnopProps {
    titel: string;
    onPress: () => void;
}

const PlusKnop = ({ titel, onPress }: PlusKnopProps) => {
    return (
        <Pressable
            onPress={onPress}
            className="flex-row items-center gap-2 px-4 h-12 bg-surface border border-line rounded-button"
        >
            <Plus size={18} color="#0B0F14" />
            <Text className="text-[14px] font-bold text-ink">{titel}</Text>
        </Pressable>
    );
};

const WedstrijdDetail = () => {
    const [stem, setStem] = useState<Stem>(null);
    const [agendaPopup, setAgendaPopup] = useState<boolean>(false);

    const ja = andereJa + (stem === "ja" ? 1 : 0);
    const nee = andereNee + (stem === "nee" ? 1 : 0);
    const totaal = ja + nee;
    const percentage = totaal > 0 ? (ja / totaal) * 100 : 0;
    const meerderheid = ja > totaal / 2;

    const kiesStem = (keuze: Stem) => {
        setStem(stem === keuze ? null : keuze);
    };

    const zetInAgenda = async () => {
        try {
            const { status } = await ExpoCalendar.requestCalendarPermissionsAsync();
            if (status !== "granted") {
                setAgendaPopup(true);
                return;
            }
            // Toegang ok: hier voeg je later het event toe met ExpoCalendar.createEventAsync(...)
            console.log("Toegang tot agenda");
        } catch (error) {
            setAgendaPopup(true);
        }
    };

    return (
        <View className="flex-1 bg-canvas">
            <Navbar page="Wedstrijddetail" back />

            <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
                <View className="items-center">
                    <Text className="text-[17px] font-bold text-ink">
                        {wedstrijd.datum} · {wedstrijd.tijd}
                    </Text>
                    <Text className="text-[14px] text-muted mt-1">{wedstrijd.zaal}</Text>
                </View>

                <View className="flex-row items-center justify-center gap-3">
                    <View className="flex-row items-center gap-1.5">
                        <Square size={14} color="#0B0F14" />
                        <Text className="text-[13px] font-bold text-ink">Team Lime</Text>
                    </View>
                    <Text className="text-[40px] font-black text-ink">
                        {totaalGoals(wedstrijd.teamLime)}–{totaalGoals(wedstrijd.teamWit)}
                    </Text>
                    <View className="flex-row items-center gap-1.5">
                        <Text className="text-[13px] font-bold text-ink">Team Wit</Text>
                        <Square size={14} color="#0B0F14" />
                    </View>
                </View>

                <View className="flex-row gap-3">
                    <TeamKaart titel="LIME" spelers={wedstrijd.teamLime} lime />
                    <TeamKaart titel="WIT" spelers={wedstrijd.teamWit} />
                </View>

                <View className="flex-row justify-between items-center">
                    <Text className="text-[18px] font-bold text-ink">Doelpunten</Text>
                    <PlusKnop titel="Doelpunt" onPress={() => console.log("Doelpunt toevoegen")} />
                </View>

                <View className="flex-row justify-between items-center">
                    <Text className="text-[18px] font-bold text-ink">Assists</Text>
                    <PlusKnop titel="Assist" onPress={() => console.log("Assist toevoegen")} />
                </View>

                <View className="bg-surface border border-line rounded-card p-5 gap-3">
                    <Text className="text-[18px] font-bold text-ink">Rematch?</Text>
                    <Text className="text-[14px] text-muted">Dezelfde teams volgende week nog eens?</Text>

                    <View className="flex-row gap-3">
                        <Pressable
                            onPress={() => kiesStem("ja")}
                            className={`flex-1 flex-row h-14 items-center justify-center gap-2 rounded-button border ${stem === "ja" ? "bg-lime border-lime" : "bg-surface border-line"}`}
                        >
                            {stem === "ja" && <Check size={18} color="#0B0F14" />}
                            <Text className="text-[16px] font-bold text-ink">Ja · {ja}</Text>
                        </Pressable>
                        <Pressable
                            onPress={() => kiesStem("nee")}
                            className={`flex-1 flex-row h-14 items-center justify-center gap-2 rounded-button border ${stem === "nee" ? "bg-lime border-lime" : "bg-surface border-line"}`}
                        >
                            {stem === "nee" && <Check size={18} color="#0B0F14" />}
                            <Text className="text-[16px] font-bold text-ink">Nee · {nee}</Text>
                        </Pressable>
                    </View>

                    <View className="h-2 rounded-full bg-canvas-alt overflow-hidden">
                        <View className="h-full bg-ink rounded-full" style={{ width: `${percentage}%` }} />
                    </View>

                    <Text className="text-[13px] text-muted">
                        {ja} van {totaal} willen een rematch{meerderheid ? " · meerderheid bereikt" : ""}
                    </Text>
                </View>

                <View className="gap-2">
                    <Pressable
                        disabled={!meerderheid}
                        onPress={() => console.log("Rematch plannen")}
                        className={`h-14 bg-lime rounded-button items-center justify-center ${!meerderheid ? "opacity-40" : ""}`}
                    >
                        <Text className="text-[16px] font-bold text-ink">Plan rematch</Text>
                    </Pressable>
                    <Text className="text-[13px] text-muted text-center">
                        Plant een nieuwe match met exact dezelfde teams (admin)
                    </Text>
                </View>

                <Pressable
                    onPress={zetInAgenda}
                    className="flex-row h-14 items-center justify-center gap-2 bg-surface border border-line rounded-button"
                >
                    <Calendar size={20} color="#0B0F14" />
                    <Text className="text-[16px] font-bold text-ink">Zet in agenda</Text>
                </Pressable>

                <Pressable onPress={() => console.log("Wedstrijd verwijderen")} className="py-2">
                    <Text className="text-[14px] font-bold text-ink text-center">Wedstrijd verwijderen</Text>
                </Pressable>
            </ScrollView>

            <AgendaPopup visible={agendaPopup} onClose={() => setAgendaPopup(false)} />
        </View>
    );
};

export default WedstrijdDetail;