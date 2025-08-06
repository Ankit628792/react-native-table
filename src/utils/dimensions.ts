import {Dimensions, PixelRatio} from 'react-native';
import {isTablet} from 'react-native-device-info';

const tablet = isTablet();

// Design dimensions based on device type
export const DesignWidth = tablet ? 1440 : 375; // Tablet: 1440, Mobile: 375
export const DesignHeight = tablet ? 1024 : 812; // Tablet: 1024, Mobile: 812

export const screenWidth = Math.max(
  Dimensions.get('window').width,
  Dimensions.get('window').height,
);
export const screenHeight = Math.min(
  Dimensions.get('window').width,
  Dimensions.get('window').height,
);

export function normalize(size: number) {
  return PixelRatio.roundToNearestPixel(size * 0.95);
}

const widthPort = (width: number) => {
  const percent = (width / DesignWidth) * 100;
  const elemWidth = parseFloat(percent + '%');
  return PixelRatio.roundToNearestPixel((screenWidth * elemWidth) / 100);
};

const heightPort = (height: number) => {
  const percent = (height / DesignHeight) * 100;
  const elemHeight = parseFloat(percent + '%');
  return PixelRatio.roundToNearestPixel((screenHeight * elemHeight) / 100);
};

export const vh = (value: number) => {
  return tablet ? heightPort(value) : widthPort(value);
};
export const vw = (value: number) => {
  return !tablet ? heightPort(value) : widthPort(value);
};

export const screenDimensions = {
  width: screenWidth,
  height: screenHeight,
}; 