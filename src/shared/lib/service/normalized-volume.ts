export const normalizedVolume = (value: number) => 100 + value * 5;

export const sliderValueFromVolume = (value: number) => (value - 100) / 5;
