import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { COLORS, FONT_FAMILY } from '../constants/theme';

export default function LevelTabs({ level, onToggle }) {
    return (
        <View style={styles.tabContainer}>
            <TouchableOpacity
                style={[styles.tabBtn, level === 1 && styles.tabBtnActive]}
                onPress={() => level !== 1 && onToggle()}
            >
                <Text style={[styles.tabText, level === 1 && styles.tabTextActive]}>Seviye 1 (Temel)</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.tabBtn, level === 2 && styles.tabBtnActive]}
                onPress={() => level !== 2 && onToggle()}
            >
                <Text style={[styles.tabText, level === 2 && styles.tabTextActive]}>Seviye 2 (Gelişmiş)</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    tabContainer: {
        flexDirection: 'row',
        marginTop: Platform.OS === 'ios' ? 10 : 20,
        backgroundColor: COLORS.windowBg,
        borderRadius: 25,
        padding: 6,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
    },
    tabBtn: {
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 20,
    },
    tabBtnActive: {
        backgroundColor: COLORS.white,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 2, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 4,
    },
    tabText: {
        fontSize: 15,
        fontFamily: FONT_FAMILY,
        fontWeight: '800',
        color: COLORS.textMuted,
    },
    tabTextActive: {
        color: COLORS.primary,
    },
});
