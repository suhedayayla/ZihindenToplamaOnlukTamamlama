import React from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY } from '../../constants/theme';

/**
 * Ortak kutu bileşeni: sayı parçalama kutuları (V-bağ altındaki)
 */
export function BondBox({ value, size, fontSize, isFocused, isWrong, hidden }) {
    if (hidden) {
        return <View style={{ width: size, height: size }} />;
    }
    return (
        <View style={[
            styles.box,
            { width: size, height: size },
            isFocused && styles.boxFocused,
            isWrong && styles.boxWrong,
        ]}>
            <Text style={[styles.boxText, { fontSize }, isWrong && styles.boxTextWrong]}>
                {value}
            </Text>
        </View>
    );
}

/**
 * V-şekilli bağ çizgileri
 */
export function BondLines({ width, lineColor = COLORS.lineDim, lineWidth = 3, lineHeight = 45, glow = false }) {
    return (
        <View style={[styles.vShape, { width, height: lineHeight }]}>
            <View style={[
                styles.line, styles.leftLine,
                { backgroundColor: lineColor, width: lineWidth, height: lineHeight + 5 },
                glow && styles.lineGlow,
            ]} />
            <View style={[
                styles.line, styles.rightLine,
                { backgroundColor: lineColor, width: lineWidth, height: lineHeight + 5 },
                glow && styles.lineGlow,
            ]} />
        </View>
    );
}

/**
 * 10 balonu + fısıltı metni (Büyük sayının altına çıkar)
 */
export function LargeNumUnder({ animOpacity, largeNum, requiredLeft, boxFont, isSuccess }) {
    return (
        <Animated.View style={[styles.underContainer, { opacity: animOpacity }]}>
            <Text style={[styles.tenBold, { fontSize: boxFont * 1.2 }]}>10</Text>
            <Text style={[styles.whisper, isSuccess && { opacity: 0.4 }]}>
                ({largeNum} + {requiredLeft})
            </Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    box: {
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.white,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 3, height: 5 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 5,
    },
    boxFocused: {
        backgroundColor: COLORS.white,
        shadowColor: COLORS.primaryGlow,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.9,
        shadowRadius: 10,
        elevation: 8,
        borderWidth: 2,
        borderColor: COLORS.primaryGlow,
    },
    boxWrong: {
        borderColor: COLORS.wrongBorder,
        backgroundColor: COLORS.wrongBg,
    },
    boxText: {
        fontFamily: FONT_FAMILY,
        fontWeight: '900',
        color: COLORS.text,
    },
    boxTextWrong: {
        color: COLORS.wrong,
    },
    vShape: {
        position: 'relative',
        alignItems: 'center',
    },
    line: {
        position: 'absolute',
        borderRadius: 1.5,
        top: -5,
    },
    lineGlow: {
        backgroundColor: COLORS.primaryGlow,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 5,
        elevation: 3,
    },
    leftLine: { transform: [{ rotate: '35deg' }], left: '25%' },
    rightLine: { transform: [{ rotate: '-35deg' }], right: '25%' },
    underContainer: {
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginTop: 5,
    },
    tenBold: {
        fontWeight: '900',
        color: COLORS.primary,
        fontFamily: FONT_FAMILY,
    },
    whisper: {
        fontSize: 14,
        color: COLORS.textSubtle,
        fontFamily: FONT_FAMILY,
        fontWeight: '800',
        marginTop: -2,
    },
});
