import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Use a standard screen width (e.g., iPhone 11 Pro width: 375)
const BASE_WIDTH = 375;

/**
 * Normalize size based on screen width
 * @param {number} size - The base size
 * @returns {number} - The scaled size
 */
export function normalize(size: number): number {
    const scale = SCREEN_WIDTH / BASE_WIDTH;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
}
