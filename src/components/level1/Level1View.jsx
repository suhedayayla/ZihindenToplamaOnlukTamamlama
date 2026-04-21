import React from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY } from '../../constants/theme';
import { BondBox, BondLines, LargeNumUnder } from '../shared/BondParts';

export default function Level1View({
    question,
    isLeftSmaller,
    largeNum, smallNum, requiredLeft,
    l1LeftVal, l1RightVal,
    focusedBoxL1, l1LeftBoxDone,
    isWrong, isSuccess,
    animOpacityTen,
    sizes,
}) {
    const { NUM_FONT, OP_FONT, BOX_FONT, BOX_SIZE } = sizes;
    const lineGlow = focusedBoxL1 === 'right';
    const isDone = isSuccess;

    const lineColor = isDone ? COLORS.lineFaded : COLORS.lineDim;
    const lineWidth = isDone ? 1.5 : 3;

    const renderBonds = (isSmallSide) => {
        const isHalfway = focusedBoxL1 === 'right' && l1LeftVal !== '' && !isWrong && !isSuccess;
        return (
            <View style={{ alignItems: 'center', marginTop: -5 }}>
                <BondLines
                    width={BOX_SIZE * 1.5}
                    lineColor={lineGlow ? COLORS.primaryGlow : lineColor}
                    lineWidth={lineGlow ? 3 : lineWidth}
                    lineHeight={40}
                    glow={lineGlow}
                />
                <View style={{ flexDirection: 'row', width: BOX_SIZE * 2.2, justifyContent: 'space-between' }}>
                    <BondBox
                        value={l1LeftVal}
                        size={BOX_SIZE}
                        fontSize={BOX_FONT}
                        isFocused={focusedBoxL1 === 'left' && !isWrong}
                        isWrong={isWrong && focusedBoxL1 === 'left'}
                        hidden={isSuccess}
                    />
                    <BondBox
                        value={l1RightVal}
                        size={BOX_SIZE}
                        fontSize={BOX_FONT}
                        isFocused={focusedBoxL1 === 'right' && !isWrong}
                        isWrong={isWrong && focusedBoxL1 === 'right'}
                    />
                </View>
            </View>
        );
    };

    return (
        <Animated.View style={[styles.row, isSuccess && { opacity: 0.6 }]}>
            <View style={styles.col}>
                <Text style={[styles.num, { fontSize: NUM_FONT, opacity: isLeftSmaller ? (isSuccess ? 0.35 : 1) : (l1LeftBoxDone ? 0.35 : 1) }]}>
                    {question.first}
                </Text>
                {isLeftSmaller ? renderBonds(true) : <LargeNumUnder animOpacity={animOpacityTen} largeNum={largeNum} requiredLeft={requiredLeft} boxFont={BOX_FONT} isSuccess={isSuccess} />}
            </View>
            <Text style={[styles.op, { fontSize: OP_FONT, opacity: isSuccess ? 0.5 : 1 }]}> + </Text>
            <View style={styles.col}>
                <Text style={[styles.num, { fontSize: NUM_FONT, opacity: !isLeftSmaller ? (isSuccess ? 0.35 : 1) : (l1LeftBoxDone ? 0.35 : 1) }]}>
                    {question.second}
                </Text>
                {!isLeftSmaller ? renderBonds(false) : <LargeNumUnder animOpacity={animOpacityTen} largeNum={largeNum} requiredLeft={requiredLeft} boxFont={BOX_FONT} isSuccess={isSuccess} />}
            </View>
            <Text style={[styles.op, { fontSize: OP_FONT, opacity: isSuccess ? 0.5 : 1 }]}> = ?</Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', width: '100%' },
    col: { alignItems: 'center', paddingHorizontal: 5 },
    num: { color: COLORS.text, fontWeight: '800', fontFamily: FONT_FAMILY },
    op: { color: COLORS.text, fontWeight: '800', fontFamily: FONT_FAMILY },
});
