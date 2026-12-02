import React from "react";
import { Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft, Plus } from "lucide-react-native";  
import { router } from "expo-router";

interface NavBarProps {
    page: string;
    back?: boolean;
    onAdd?: () => void;   
}

const Navbar = ({page, back = false, onAdd} : NavBarProps) => {
    return (
        <SafeAreaView edges={["top"]} style={{ backgroundColor: "#FFFFFF" }}>
            <View className="h-14 justify-center bg-surface border-b border-line">
                {back && (
                    <Pressable
                        onPress={() => router.canGoBack() ? router.back() : router.replace("/")}
                        className="absolute left-4 w-10 h-10 items-center justify-center z-10"
                    >
                        <ChevronLeft size={22} color="#0B0F14" />
                    </Pressable>
                )}
                <Text className="text-[18px] font-bold text-ink text-center">{page}</Text>
                {onAdd && (
                    <Pressable
                        onPress={onAdd}
                        className="absolute right-4 w-11 h-11 items-center justify-center bg-lime rounded-button z-10"
                    >
                        <Plus size={22} color="#0B0F14" />
                    </Pressable>
                )}
            </View>
        </SafeAreaView>
    );
};

export default Navbar;