import { useState, useRef } from 'react';
import { Animated, LayoutAnimation } from 'react-native';

export const useGameStateL2 = (l2_u1, requiredForTenL2, remainderL2) => {
    const [l2LargeLeft, setL2LargeLeft] = useState('');
    const [l2LargeRight, setL2LargeRight] = useState('');
    const [l2SmallLeft, setL2SmallLeft] = useState('');
    const [l2SmallRight, setL2SmallRight] = useState('');
    const [focusedBoxL2, setFocusedBoxL2] = useState('largeLeft');
    const [l2Step, setL2Step] = useState(0);
    const [status, setStatus] = useState('playing');
    const [warningMsg, setWarningMsg] = useState('');

    const animOverlayFade = useRef(new Animated.Value(0)).current;
    const scrollViewRef = useRef();

    const autoScroll = () => {
        setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 150);
    };

    const animateStep = (step) => {
        LayoutAnimation.configureNext({
            duration: 400,
            create: { type: 'easeInEaseOut', property: 'opacity' },
            update: { type: 'spring', springDamping: 0.8 },
            delete: { type: 'linear', property: 'opacity' },
        });
        setL2Step(step);
        autoScroll();
    };

    const reset = () => {
        setL2LargeLeft(''); setL2LargeRight('');
        setL2SmallLeft(''); setL2SmallRight('');
        setFocusedBoxL2('largeLeft'); setL2Step(0);
        setStatus('playing'); setWarningMsg('');
        animOverlayFade.setValue(0);
    };

    const validateLargeFull = (leftStr, rightStr) => {
        if (parseInt(leftStr) === 10 && parseInt(rightStr) === l2_u1) {
            animateStep(1);
            setFocusedBoxL2('smallLeft');
        } else {
            setStatus('wrong');
            setFocusedBoxL2('largeLeft');
            setTimeout(() => { setL2LargeLeft(''); setL2LargeRight(''); }, 600);
        }
    };

    const validateSmallFull = (leftStr, rightStr) => {
        if (parseInt(leftStr) === requiredForTenL2 && parseInt(rightStr) === remainderL2) {
            animateStep(2);
            setFocusedBoxL2(null);
            setL2SmallLeft('');
            setStatus('success');
            Animated.timing(animOverlayFade, {
                toValue: 1, duration: 800, useNativeDriver: true,
            }).start();
        } else {
            setStatus('wrong');
            setFocusedBoxL2('smallLeft');
            setTimeout(() => { setL2SmallLeft(''); setL2SmallRight(''); }, 600);
        }
    };

    const handlePress = (num, setWarn) => {
        if (status === 'success') return;
        setWarningMsg('');
        const numStr = num.toString();

        if (status === 'wrong') {
            setStatus('playing');
            if (l2Step === 0) {
                setL2LargeLeft(''); setL2LargeRight(''); setFocusedBoxL2('largeLeft');
                if (num === 10) { setL2LargeLeft('10'); setFocusedBoxL2('largeRight'); }
                else setWarningMsg('Önce onluğu (10) yerleştirmelisin! 😊');
            } else {
                setL2SmallLeft(''); setL2SmallRight(''); setFocusedBoxL2('smallLeft');
                setL2SmallLeft(numStr); setFocusedBoxL2('smallRight');
            }
            return;
        }

        if (l2Step === 0) {
            if (focusedBoxL2 === 'largeLeft') {
                if (num === 10) { setL2LargeLeft('10'); setFocusedBoxL2('largeRight'); }
                else setWarningMsg('Önce onluğu (10) yerleştirmelisin! 😊');
            } else if (focusedBoxL2 === 'largeRight') {
                if (num === 10) setWarningMsg('Buraya birlikleri yazmalısın!');
                else { setL2LargeRight(numStr); validateLargeFull('10', numStr); }
            }
        } else if (l2Step === 1) {
            if (focusedBoxL2 === 'smallLeft') {
                if (num === 10) setWarningMsg('Buraya küçük rakamları bulmalıyız!');
                else { setL2SmallLeft(numStr); setFocusedBoxL2('smallRight'); }
            } else if (focusedBoxL2 === 'smallRight') {
                if (num === 10) setWarningMsg('Buraya küçük rakamları bulmalıyız!');
                else { setL2SmallRight(numStr); validateSmallFull(l2SmallLeft, numStr); }
            }
        }
    };

    return {
        l2LargeLeft, l2LargeRight, l2SmallLeft, l2SmallRight,
        focusedBoxL2, l2Step, status, warningMsg, setWarningMsg,
        animOverlayFade, scrollViewRef,
        handlePress, reset,
        isWrong: status === 'wrong',
        isSuccess: status === 'success',
    };
};
