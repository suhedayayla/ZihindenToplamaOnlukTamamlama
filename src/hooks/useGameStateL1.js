import { useState, useRef } from 'react';
import { Animated, LayoutAnimation } from 'react-native';

export const useGameStateL1 = (question, smallNum, largeNum, requiredLeft) => {
    const [l1LeftVal, setL1LeftVal] = useState('');
    const [l1RightVal, setL1RightVal] = useState('');
    const [focusedBoxL1, setFocusedBoxL1] = useState('left');
    const [l1MergeStep, setL1MergeStep] = useState(0);
    const [status, setStatus] = useState('playing');
    const [warningMsg, setWarningMsg] = useState('');

    const animOpacityTen = useRef(new Animated.Value(0)).current;
    const animOverlayFade = useRef(new Animated.Value(0)).current;

    const reset = () => {
        setL1LeftVal(''); setL1RightVal('');
        setFocusedBoxL1('left'); setL1MergeStep(0);
        setStatus('playing'); setWarningMsg('');
        animOpacityTen.setValue(0);
        animOverlayFade.setValue(0);
    };

    const validateLeft = (val, reqdLeft) => {
        const target = reqdLeft !== undefined ? reqdLeft : requiredLeft;
        if (parseInt(val) === target) {
            setFocusedBoxL1('right');
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setL1MergeStep(1);
            Animated.timing(animOpacityTen, {
                toValue: 1, duration: 600, useNativeDriver: true,
            }).start(() => setL1MergeStep(2));
        } else {
            setStatus('wrong');
            setFocusedBoxL1('left');
            setTimeout(() => { setL1LeftVal(''); setL1RightVal(''); }, 600);
        }
    };

    const validateRight = (prevLeft, val, smNum) => {
        const target = smNum !== undefined ? smNum : smallNum;
        if (parseInt(prevLeft) + parseInt(val) === target) {
            setStatus('success');
            setFocusedBoxL1(null);
            setL1LeftVal('');
            Animated.timing(animOverlayFade, {
                toValue: 1, duration: 600, useNativeDriver: true,
            }).start();
        } else {
            setStatus('wrong');
            setFocusedBoxL1('left');
            setL1MergeStep(0);
            animOpacityTen.setValue(0);
            setTimeout(() => { setL1LeftVal(''); setL1RightVal(''); }, 600);
        }
    };

    const handlePress = (num) => {
        if (status === 'success') return;
        setWarningMsg('');

        const numStr = num.toString();

        if (status === 'wrong') {
            setStatus('playing');
            setL1LeftVal(''); setL1RightVal(''); setFocusedBoxL1('left');
            setL1LeftVal(numStr);
            validateLeft(numStr);
            return;
        }

        if (focusedBoxL1 === 'left') {
            setL1LeftVal(numStr); validateLeft(numStr);
        } else if (focusedBoxL1 === 'right') {
            setL1RightVal(numStr); validateRight(l1LeftVal, numStr);
        }
    };

    return {
        l1LeftVal, l1RightVal, focusedBoxL1,
        l1MergeStep, status, warningMsg, setWarningMsg,
        animOpacityTen, animOverlayFade,
        handlePress, reset,
        isWrong: status === 'wrong',
        isSuccess: status === 'success',
        l1LeftBoxDone: focusedBoxL1 === 'right' || status === 'success',
    };
};
