import React from "react";
import { Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface FooterProps {
    action: string;
    onPress?: () => void;
    secondaryAction?: string;
    onSecondaryPress?: () => void;
}

const Footer = ({action, onPress, secondaryAction, onSecondaryPress} : FooterProps) => {
    return (
        <SafeAreaView edges={["bottom"]} style={{ backgroundColor: "#FFFFFF" }}>
            <View className="bg-surface border-t border-line px-5 py-3 flex-row gap-3">
                {secondaryAction && (
                    <Pressable onPress={onSecondaryPress} className="flex-1 bg-surface h-12 justify-center border border-line rounded-button">
                        <Text className="text-[16px] font-bold text-ink text-center">{secondaryAction}</Text>
                    </Pressable>
                )}
                <Pressable onPress={onPress} className="flex-1 bg-lime h-12 justify-center rounded-button">
                    <Text className="text-[16px] font-semibold text-ink text-center">{action}</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
};

export default Footer;