import MaskedView from '@react-native-masked-view/masked-view';
import { RADIUS } from '@shared/styles';
import React from 'react';
import { Image, StyleSheet, View, ViewProps } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface SpriteBackgroundProps extends ViewProps {}

const SpriteBackground = ({ children, style }: SpriteBackgroundProps) => {
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    Image.prefetch(Image.resolveAssetSource(require('./bgmask.webp')).uri).then(
      loaded => {
        setIsLoaded(loaded);
      },
    );
  }, []);

  return (
    <View style={[styles.container, style]}>
      <MaskedView
        style={styles.maskedView}
        key={isLoaded ? 'mask' : undefined}
        maskElement={
          <Image source={require('./bgmask.webp')} style={styles.mask} />
        }
      >
        <LinearGradient
          colors={['#fe650f', 'rgba(255, 245, 0, 0.03)']}
          style={styles.gradient}
          useAngle={true}
          angle={137}
          angleCenter={{ x: 0.5, y: 0.5 }}
        />
      </MaskedView>
      {children}
    </View>
  );
};

export default SpriteBackground;

const styles = StyleSheet.create({
  container: { height: '100%' },
  maskedView: { flex: 1, ...StyleSheet.absoluteFill },
  mask: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  gradient: {
    width: '100%',
    height: '100%',
    opacity: 0.53,
    borderRadius: RADIUS.radius8,
  },
});
