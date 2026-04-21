import React, { useState } from 'react';
import {
    SafeAreaView, View, ScrollView, StyleSheet, Platform,
    StatusBar, useWindowDimensions, LayoutAnimation, UIManager,
} from 'react-native';

import { COLORS, makeScales } from '../constants/theme';
import { MAX_UI_WIDTH } from '../constants/game';
import { generateQuestion, getSuffix, getFromSuffix } from '../utils/questionEngine';
import { useGameStateL1 } from '../hooks/useGameStateL1';
import { useGameStateL2 } from '../hooks/useGameStateL2';

import LevelTabs from '../components/LevelTabs';
import TutorialBanner from '../components/TutorialBanner';
import Keypad from '../components/Keypad';
import SuccessOverlay from '../components/SuccessOverlay';
import Level1View from '../components/level1/Level1View';
import Level2View from '../components/level2/Level2View';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function GameScreen() {
    const { width: windowWidth } = useWindowDimensions();
    const uiWidth = Math.min(windowWidth, MAX_UI_WIDTH);

    const [level, setLevel] = useState(1);
    const [question, setQuestion] = useState({ first: 9, second: 7 });

    const sizes = makeScales(uiWidth, level);
    const { NUM_FONT, OP_FONT, BOX_FONT, BOX_SIZE, KEY_SIZE, KEY_FONT, TUTO_FONT, OVL_FONT, OVL_BTN, lvlScale } = sizes;

    // Derived math values
    const isLeftSmaller = question.first < question.second;
    const largeNum = isLeftSmaller ? question.second : question.first;
    const smallNum = isLeftSmaller ? question.first : question.second;
    const requiredLeft = 10 - largeNum;

    const l2_u1 = question.first % 10;
    const l2_u2 = question.second;
    const targetUnitL2 = Math.max(l2_u1, l2_u2);
    const decompUnitL2 = Math.min(l2_u1, l2_u2);
    const isU1Decomp = l2_u1 < l2_u2;
    const requiredForTenL2 = 10 - targetUnitL2;
    const remainderL2 = decompUnitL2 - requiredForTenL2;

    // Hooks
    const l1 = useGameStateL1(question, smallNum, largeNum, requiredLeft);
    const l2 = useGameStateL2(l2_u1, requiredForTenL2, remainderL2);

    // Tutorial text
    const tutorialText = () => {
        if (level === 1) {
            if (l1.l1MergeStep === 2) return `Bak! ${largeNum} ile ${requiredLeft} birleşti 10 oldu.\nŞimdi 10'un üzerine ${getFromSuffix(smallNum)} kalanı ekleyelim.`;
            return `${getSuffix(largeNum)} 10 yapmak için kaç eklemeliyiz?`;
        }
        if (l2.l2Step === 0) return `Hadi önce ${question.first}'in içindeki onluğu ve birliği ayıralım!`;
        if (l2.l2Step === 1) return `Şimdi büyük olan ${targetUnitL2}'yi 10 yapmak için\n${getFromSuffix(decompUnitL2)} kaç alacağımızı bulalım!`;
        return 'Harika! İki tane onluk ve kalan birliğimiz birleşti.';
    };

    const resetAll = (lvl, lastSum = -1) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        l1.reset();
        l2.reset();
        setQuestion(generateQuestion(lvl, lastSum));
    };

    const handleLevelToggle = () => {
        const next = level === 1 ? 2 : 1;
        setLevel(next);
        resetAll(next);
    };

    const nextQuestion = () => {
        const currentSum = question.first + question.second;
        resetAll(level, currentSum);
    };

    const handlePress = (num) => {
        if (level === 1) l1.handlePress(num);
        else l2.handlePress(num);
    };

    const activeStatus = level === 1 ? l1.status : l2.status;
    const isWrong = activeStatus === 'wrong';
    const isSuccess = activeStatus === 'success';
    const warning = level === 1 ? l1.warningMsg : l2.warningMsg;

    return (
        <SafeAreaView style={styles.window}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.windowBg} />
            <View style={[styles.app, { width: uiWidth }]}>

                <LevelTabs level={level} onToggle={handleLevelToggle} />

                <TutorialBanner
                    warningMsg={warning}
                    isWrong={isWrong}
                    isSuccess={isSuccess}
                    tutorialText={tutorialText()}
                    fontSize={TUTO_FONT}
                />

                <ScrollView
                    ref={l2.scrollViewRef}
                    style={styles.scroll}
                    contentContainerStyle={[styles.scrollContent, { paddingBottom: 350 }]}
                    bounces={true}
                    showsVerticalScrollIndicator={false}
                >
                    {level === 1 ? (
                        <Level1View
                            question={question}
                            isLeftSmaller={isLeftSmaller}
                            largeNum={largeNum} smallNum={smallNum} requiredLeft={requiredLeft}
                            l1LeftVal={l1.l1LeftVal} l1RightVal={l1.l1RightVal}
                            focusedBoxL1={l1.focusedBoxL1}
                            l1LeftBoxDone={l1.l1LeftBoxDone}
                            isWrong={l1.isWrong} isSuccess={l1.isSuccess}
                            animOpacityTen={l1.animOpacityTen}
                            sizes={sizes}
                        />
                    ) : (
                        <Level2View
                            question={question}
                            l2_u1={l2_u1} l2_u2={l2_u2}
                            isU1Decomp={isU1Decomp}
                            targetUnitL2={targetUnitL2}
                            requiredForTenL2={requiredForTenL2}
                            remainderL2={remainderL2}
                            l2Step={l2.l2Step}
                            focusedBoxL2={l2.focusedBoxL2}
                            boxState={{
                                largeLeft: l2.l2LargeLeft,
                                largeRight: l2.l2LargeRight,
                                smallLeft: l2.l2SmallLeft,
                                smallRight: l2.l2SmallRight,
                                l2SmallLeft: l2.l2SmallLeft,
                            }}
                            isWrong={l2.isWrong} isSuccess={l2.isSuccess}
                            sizes={sizes}
                            lvlScale={lvlScale}
                        />
                    )}
                </ScrollView>

                {/* Sabit alt klavye */}
                <View style={styles.bottom}>
                    <Keypad level={level} keySize={KEY_SIZE} keyFont={KEY_FONT} onPress={handlePress} />
                    {isSuccess && (
                        <SuccessOverlay
                            level={level}
                            animOverlayFade={level === 1 ? l1.animOverlayFade : l2.animOverlayFade}
                            overlayFont={OVL_FONT}
                            btnFont={OVL_BTN}
                            l1RightVal={l1.l1RightVal}
                            remainderL2={remainderL2}
                            onContinue={nextQuestion}
                        />
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    window: {
        flex: 1,
        backgroundColor: COLORS.windowBg,
        alignItems: 'center',
    },
    app: {
        flex: 1,
        backgroundColor: COLORS.background,
        alignItems: 'center',
        justifyContent: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 3,
    },
    scroll: { flex: 1, width: '100%' },
    scrollContent: { alignItems: 'center', paddingVertical: 10 },
    bottom: {
        position: 'absolute',
        bottom: 0,
        zIndex: 100,
        width: '100%',
        alignItems: 'center',
        paddingTop: 15,
        paddingBottom: Platform.OS === 'ios' ? 40 : 25,
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderColor: COLORS.windowBg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 15,
    },
});
