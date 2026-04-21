import React from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, Platform } from 'react-native';
import { COLORS, FONT_FAMILY } from '../constants/theme';

export default function SuccessOverlay({ level, animOverlayFade, overlayFont, btnFont, l1RightVal, remainderL2, onContinue }) {
    const result = level === 1
        ? { left: '10', right: l1RightVal, total: 10 + parseInt(l1RightVal || '0') }
        : { left: '20', right: String(remainderL2), total: 20 + remainderL2 };

    return (
        <Animated.View style={[styles.overlay, { opacity: animOverlayFade }]}>
            <View style={styles.equationBox}>
                <Text style={[styles.equation, { fontSize: overlayFont }]}>
                    <Text style={styles.blue}>{result.left}</Text>
                    {' + '}
                    <Text style={styles.orange}>{result.right}</Text>
                    {' = '}
                    <Text style={styles.green}>{result.total}</Text>
                </Text>
            </View>
            <TouchableOpacity style={styles.continueBtn} onPress={onContinue} activeOpacity={0.8}>
                <Text style={[styles.continueTxt, { fontSize: btnFont }]}>DEVAM ET</Text>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(249, 249, 249, 0.88)',
        ...(Platform.OS === 'web' && { backdropFilter: 'blur(8px)' }),
        zIndex: 50,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
    },
    equationBox: {
        marginBottom: 25,
        backgroundColor: COLORS.white,
        paddingVertical: 20,
        paddingHorizontal: 35,
        borderRadius: 25,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
        elevation: 10,
    },
    equation: {
        fontFamily: FONT_FAMILY,
        fontWeight: '900',
        color: COLORS.text,
    },
    blue: { color: COLORS.primary },
    orange: { color: COLORS.accent },
    green: { color: COLORS.success },
    continueBtn: {
        backgroundColor: COLORS.success,
        paddingVertical: 22,
        paddingHorizontal: 75,
        borderRadius: 40,
        shadowColor: COLORS.success,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    continueTxt: {
        color: COLORS.white,
        fontFamily: FONT_FAMILY,
        fontWeight: '900',
        letterSpacing: 2,
    },
});
