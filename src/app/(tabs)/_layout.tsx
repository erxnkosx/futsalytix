import { Tabs } from "expo-router/js-tabs";
import { View, Text } from "react-native";
import { Calendar, Users, ChartNoAxesColumn, User, LucideIcon } from "lucide-react-native";

interface TabIconProps {
    Icon: LucideIcon;
    label: string;
    focused: boolean;
}

const TabIcon = ({ Icon, label, focused }: TabIconProps) => {
    return (
        <View className={`items-center justify-center px-4 py-2 rounded-card min-w-[96px] ${focused ? "bg-lime" : ""}`}>
            <Icon size={22} color={focused ? "#0B0F14" : "#5B6773"} />
            <Text className={`text-[12px] font-bold mt-1 ${focused ? "text-ink" : "text-muted"}`}>
                {label}
            </Text>
        </View>
    );
};

const TabLayout = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,      
                tabBarShowLabel: false,   
                tabBarStyle: {
                    height: 90,
                    paddingTop: 12,
                    backgroundColor: "#FFFFFF",
                    borderTopColor: "#E3E8ED",
                },
                tabBarIconStyle: { width: "100%", height: "100%" },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={Calendar} label="Wedstrijden" focused={focused} /> }}
            />
            <Tabs.Screen
                name="selectie"
                options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={Users} label="Selectie" focused={focused} /> }}
            />
            <Tabs.Screen
                name="statistieken"
                options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={ChartNoAxesColumn} label="Statistieken" focused={focused} /> }}
            />
            <Tabs.Screen
                name="profiel"
                options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={User} label="Profiel" focused={focused} /> }}
            />
        </Tabs>
    );
};

export default TabLayout;