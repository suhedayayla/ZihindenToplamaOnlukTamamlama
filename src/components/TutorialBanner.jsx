import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY } from '../constants/theme';

export default function TutorialBanner({ warningMsg, isWrong, isSuccess, tutorialText, fontSize }) {
    if (isSuccess) return <View style={styles.spacer} />;

    if (warningMsg) {
        return (
            <View style={styles.spacer}>
                <Text style={[styles.wrongText, { fontSize }]}>{warningMsg}</Text>
            </View>
        );
    }
    if (isWrong) {
        return (
            <View style={styles.spacer}>
                <Text style={[styles.wrongText, { fontSize }]}>Tekrar deneyelim mi? 😊</Text>
            </View>
        );
    }
    return (
        <View style={styles.spacer}>
            <View style={styles.tutorialBox}>
                <Text style={[styles.tutorialText, { fontSize: fontSize * 0.9, lineHeight: fontSize * 1.3 }]}>
                    {tutorialText}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    spacer: {
        height: 70,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 15,
        marginBottom: 5,
    },
    tutorialBox: {
        backgroundColor: COLORS.primaryLight,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: COLORS.primaryBorder,
        shadowColor: '#8E9CAA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    tutorialText: {
        fontFamily: FONT_FAMILY,
        color: COLORS.primary,
        fontWeight: '800',
        textAlign: 'center',
    },
    wrongText: {
        fontFamily: FONT_FAMILY,
        color: COLORS.wrong,
        fontWeight: '800',
        textAlign: 'center',
    },
});
