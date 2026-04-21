// Oyun Kuralları ve Sınır Değerler
export const LEVEL_RULES = {
    1: {
        description: 'Tek basamaklı sayıların 10\'a tamamlanması',
        firstMin: 2,
        firstMax: 9,
        secondMin: 2,
        secondMax: 9,
        sumMin: 11,
        sumMax: 18,
    },
    2: {
        description: 'İki basamaklı sayıların onluk-birlik ayrımı',
        firstMin: 11,
        firstMax: 19,
        secondMin: 2,
        secondMax: 9,
    },
};

export const MAX_GEN_ATTEMPTS = 30;
export const MAX_UI_WIDTH = 600;
