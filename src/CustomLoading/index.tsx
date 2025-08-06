import {ActivityIndicator, StyleProp, View, ViewStyle} from 'react-native';
import React from 'react';
import {styles} from './styles';

const CustomLoading = ({style}: {style?: StyleProp<ViewStyle>}) => {
  const ViewComponent = View as any;
  const ActivityIndicatorComponent = ActivityIndicator as any;

  return (
    <ViewComponent style={[styles.main, style]}>
      <ActivityIndicatorComponent />
    </ViewComponent>
  );
};

export default CustomLoading;
