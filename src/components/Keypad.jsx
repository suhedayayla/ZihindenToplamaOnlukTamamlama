import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY } from '../constants/theme';

export default function Keypad({ level, keySize, keyFont, onPress }) {
    return (
        <View style={styles.wrapper}>
            <View style={styles.grid}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <TouchableOpacity
                        key={num}
                        style={[styles.keyBtn, { width: keySize, height: keySize }]}
                        onPress={() => onPress(num)}
                        activeOpacity={0.6}
                    >
                        <Text style={[styles.keyText, { fontSize: keyFont }]}>{num}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {level === 2 && (
                <TouchableOpacity
                    style={[styles.tenBtn, { width: keySize * 3 + 32, height: keySize * 0.85 }]}
                    onPress={() => onPress(10)}
                    activeOpacity={0.8}
                >
                    <Text style={[styles.tenText, { fontSize: keyFont * 1.2 }]}>10</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        alignItems: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    keyBtn: {
        backgroundColor: COLORS.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 22,
        margin: 8,
        borderWidth: 1,
        borderColor: COLORS.white,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 3, height: 5 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 6,
    },
    keyText: {
        fontFamily: FONT_FAMILY,
        color: COLORS.primary,
        fontWeight: '900',
    },
    tenBtn: {
        backgroundColor: COLORS.tenGreen,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 22,
        marginTop: 15,
        borderWidth: 1,
        borderColor: COLORS.white,
        shadowColor: '#6DD5ED',
        shadowOffset: { width: 2, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    tenText: {
        fontFamily: FONT_FAMILY,
        color: COLORS.tenGreenText,
        fontWeight: '900',
        letterSpacing: 2,
    },
});
