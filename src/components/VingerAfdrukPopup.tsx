import React, { useState } from "react";
import { Text, View, Modal, Pressable } from "react-native";
import { FingerprintPattern, X } from "lucide-react-native";

interface VingerAfdrukProps {
    visible: boolean;
    onClose : () => void;
}

const Index = ({visible, onClose} : VingerAfdrukProps) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose} 
        >
            <View className="flex-1 bg-black/60 items-center justify-center px-6">
                <View className="w-full max-w-[340px] bg-surface rounded-[24px] p-6">
                    <View className="self-end w-10 h-10 items-center justify-center rounded-field bg-canvas-alt">
                        <Pressable onPress={onClose}>
                        <X size={20} color="#0B0F14" />
                        </Pressable>
                    </View>
                    <View className="w-[76px] h-[76px] self-center items-center justify-center rounded-full bg-canvas-alt border-[1.5px] border-ink">
                        <FingerprintPattern size={34} color="#0B0F14" />
                    </View>
                    <Text className="text-[20px] mt-5 font-bold text-ink text-center">Inloggen met vingerafdruk</Text>
                    <Text className="text-[13px] mt-2 leading-5 text-muted-light text-center">Raak de vingerafdruksensor aan om in te loggen.</Text>

                    <View className="mt-6 gap-3">
                        <View className="bg-canvas-alt h-12 flex-row items-center justify-center gap-2 rounded-button">
                            <View className="w-2 h-2 rounded-full border-[1.5px] border-ink" />
                            <Text className="text-[12px] font-semibold text-muted text-center">Wachten op vingerafdruk…</Text>
                        </View>

                        <Pressable onPress={onClose} className="bg-surface h-12 justify-center border border-line rounded-button">
                            <Text className="text-[15px] font-bold text-ink text-center">
                                Annuleren
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>

    );
};

export default Index;