import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY } from '../../constants/theme';
import { BondBox, BondLines } from '../shared/BondParts';

// --- Paylaşılan bond renderer (L2 büyük sayı bölme kutuları) ---
export function L2Bonds({ isActive, boxState, focusedBoxL2, isWrong, isSuccess, sizes, boxKeys }) {
    const { BOX_SIZE, BOX_FONT } = sizes;
    const sc = isActive ? 1 : 0.8;
    const bSize = BOX_SIZE * sc;
    const bFont = BOX_FONT * sc;
    const lc = isActive ? COLORS.lineDim : COLORS.lineFaded;
    const lw = isActive ? 3 : 1.5;
    const lh = isActive ? 40 : 25;
    const bg = isActive ? COLORS.background : COLORS.boxBg;
    const tc = isActive ? COLORS.text : COLORS.textMuted;

    const [leftKey, rightKey] = boxKeys;

    return (
        <View style={{ alignItems: 'center', marginTop: -8 }}>
            <BondLines width={bSize * 1.5} lineColor={lc} lineWidth={lw} lineHeight={lh} />
            <View style={{ flexDirection: 'row', width: bSize * 2.2, justifyContent: 'space-between' }}>
                <BondBox
                    value={boxState[leftKey]}
                    size={bSize}
                    fontSize={bFont}
                    isFocused={focusedBoxL2 === leftKey && isActive && !isWrong}
                    isWrong={isWrong && focusedBoxL2 === leftKey}
                    hidden={leftKey === 'smallLeft' && isSuccess}
                />
                <BondBox
                    value={boxState[rightKey]}
                    size={bSize}
                    fontSize={bFont}
                    isFocused={focusedBoxL2 === rightKey && isActive && !isWrong}
                    isWrong={isWrong && focusedBoxL2 === rightKey}
                />
            </View>
        </View>
    );
}

export default function Level2View({
    question, l2_u1, l2_u2,
    isU1Decomp, targetUnitL2, requiredForTenL2, remainderL2,
    l2Step, focusedBoxL2,
    boxState,
    isWrong, isSuccess,
    sizes, lvlScale,
}) {
    const { NUM_FONT, OP_FONT } = sizes;

    const bondProps = { focusedBoxL2, isWrong, isSuccess, sizes };

    // Step 1 row bileşeni
    const Row1 = () => {
        const active = l2Step === 0;
        const sc = active ? 1 : 0.8;
        const tc = active ? COLORS.text : COLORS.textMuted;
        const fw = active ? '800' : '600';
        const done = focusedBoxL2 === 'largeRight' || l2Step >= 1;
        return (
            <View style={[styles.row, { opacity: active ? 1 : 0.4 }]}>
                <View style={styles.col}>
                    <Text style={[styles.num, { fontSize: NUM_FONT * sc, color: tc, fontWeight: fw, opacity: active && done ? 0.35 : 1 }]}>{question.first}</Text>
                    <L2Bonds isActive={active} boxState={boxState} boxKeys={['largeLeft', 'largeRight']} {...bondProps} />
                </View>
                <Text style={[styles.op, { fontSize: OP_FONT * sc, color: tc, fontWeight: fw }]}> + </Text>
                <View style={styles.col}>
                    <Text style={[styles.num, { fontSize: NUM_FONT * sc, color: tc, fontWeight: fw }]}>{question.second}</Text>
                </View>
            </View>
        );
    };

    // Step 2 row bileşeni
    const Row2 = () => {
        const active = l2Step === 1;
        const sc = active ? 1 : 0.8;
        const tc = active ? COLORS.text : COLORS.textMuted;
        const bc = active ? COLORS.primary : COLORS.textMuted;
        const fw = active ? '800' : '600';
        const firstDone = boxState.l2SmallLeft !== '' || l2Step >= 2;
        const u1Op = active && !isU1Decomp && firstDone ? 0.32 : 1;
        const u2Op = active && isU1Decomp && firstDone ? 0.32 : 1;
        return (
            <View style={[styles.row, { opacity: active ? 1 : 0.4, marginTop: active ? 20 : 0 }]}>
                <View style={styles.colS}><Text style={[styles.num, { fontSize: NUM_FONT * sc, color: bc, fontWeight: fw }]}>10</Text></View>
                <Text style={[styles.op, { fontSize: OP_FONT * sc, color: tc, fontWeight: fw }]}> + </Text>
                <View style={styles.colS}>
                    <Text style={[styles.num, { fontSize: NUM_FONT * sc, color: tc, fontWeight: fw, opacity: u1Op }]}>{l2_u1}</Text>
                    {l2Step >= 1 && isU1Decomp && <L2Bonds isActive={active} boxState={boxState} boxKeys={['smallLeft', 'smallRight']} {...bondProps} />}
                </View>
                <Text style={[styles.op, { fontSize: OP_FONT * sc, color: tc, fontWeight: fw }]}> + </Text>
                <View style={styles.colS}>
                    <Text style={[styles.num, { fontSize: NUM_FONT * sc, color: tc, fontWeight: fw, opacity: u2Op }]}>{l2_u2}</Text>
                    {l2Step >= 1 && !isU1Decomp && <L2Bonds isActive={active} boxState={boxState} boxKeys={['smallLeft', 'smallRight']} {...bondProps} />}
                </View>
            </View>
        );
    };

    // Step 3 row bileşeni
    const Row3 = () => {
        const active = l2Step === 2;
        const sc = active ? 1 : 0.8;
        const bc = active ? COLORS.primary : COLORS.textMuted;
        const oc = active ? COLORS.accent : COLORS.textMuted;
        const tc = active ? COLORS.text : COLORS.textMuted;
        const fw = active ? '800' : '600';
        const wc = active ? COLORS.textSubtle : COLORS.textVeryMuted;
        return (
            <View style={[styles.row, { opacity: active ? 1 : 0.4, marginTop: 20 }]}>
                <View style={styles.colS}><Text style={[styles.num, { fontSize: NUM_FONT * sc, color: bc, fontWeight: fw }]}>10</Text></View>
                <Text style={[styles.op, { fontSize: OP_FONT * sc, color: tc, fontWeight: fw }]}> + </Text>
                <View style={[styles.colS, { alignItems: 'center' }]}>
                    <Text style={[styles.num, { fontSize: NUM_FONT * sc, color: bc, fontWeight: fw }]}>10</Text>
                    <Text style={[styles.whisper, { fontSize: 13 * lvlScale, color: wc }]}>
                        ({isU1Decomp ? `${requiredForTenL2} + ${targetUnitL2}` : `${targetUnitL2} + ${requiredForTenL2}`})
                    </Text>
                </View>
                <Text style={[styles.op, { fontSize: OP_FONT * sc, color: tc, fontWeight: fw }]}> + </Text>
                <View style={styles.colS}><Text style={[styles.num, { fontSize: NUM_FONT * sc, color: oc, fontWeight: fw }]}>{remainderL2}</Text></View>
            </View>
        );
    };

    return (
        <View style={{ width: '100%', alignItems: 'center' }}>
            <Row1 />
            {l2Step >= 1 && <Row2 />}
            {l2Step >= 2 && <Row3 />}
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', width: '100%' },
    col: { alignItems: 'center', paddingHorizontal: 5 },
    colS: { alignItems: 'center', paddingHorizontal: 3 },
    num: { fontWeight: '800', fontFamily: FONT_FAMILY },
    op: { color: COLORS.text, fontWeight: '800', fontFamily: FONT_FAMILY },
    whisper: { fontWeight: '800', fontFamily: FONT_FAMILY },
});
