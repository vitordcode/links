import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 52,
        backgroundColor: colors.gray[900],
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.gray[800],
        padding: 10,
        fontSize: 16,
        color: colors.gray[200],
    },
});