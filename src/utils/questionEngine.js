import { LEVEL_RULES, MAX_GEN_ATTEMPTS } from '../constants/game';

/**
 * Verilen seviyeye göre rastgele bir toplama sorusu üretir.
 * lastSum ile aynı toplamın art arda gelmesi engellenir.
 */
export const generateQuestion = (level, lastSum = -1) => {
    const pairs = [];
    const rules = LEVEL_RULES[level];

    if (level === 1) {
        for (let i = rules.firstMin; i <= rules.firstMax; i++) {
            for (let j = rules.secondMin; j <= rules.secondMax; j++) {
                if (i + j > 10 && i + j <= rules.sumMax) {
                    pairs.push({ first: i, second: j });
                }
            }
        }
        let pair;
        let attempts = 0;
        do {
            const idx = Math.floor(Math.random() * pairs.length);
            pair = pairs[idx];
            attempts++;
        } while (pair.first + pair.second === lastSum && attempts < MAX_GEN_ATTEMPTS);

        if (Math.random() > 0.5) return { first: pair.second, second: pair.first };
        return pair;
    } else {
        for (let i = rules.firstMin; i <= rules.firstMax; i++) {
            for (let j = rules.secondMin; j <= rules.secondMax; j++) {
                if ((i % 10) + j > 10) {
                    pairs.push({ first: i, second: j });
                }
            }
        }
        let pair;
        let attempts = 0;
        do {
            const idx = Math.floor(Math.random() * pairs.length);
            pair = pairs[idx];
            attempts++;
        } while (pair.first + pair.second === lastSum && attempts < MAX_GEN_ATTEMPTS);
        return pair;
    }
};

/** Türkçe belirtme hâli eki (accusative): "6'yı", "9'u" vb. */
export const getSuffix = (num) => {
    if (num === 6) return "6'yı";
    if (num === 7) return "7'yi";
    if (num === 8) return "8'i";
    if (num === 9) return "9'u";
    return `${num}'i`;
};

/** Türkçe ayrılma hâli eki (ablative): "6'dan", "8'den" vb. */
export const getFromSuffix = (num) => {
    const lastDigit = num % 10;
    switch (lastDigit) {
        case 1: case 2: case 7: case 8: return `${num}'den`;
        case 3: case 4: case 5: return `${num}'ten`;
        default: return `${num}'dan`;
    }
};
