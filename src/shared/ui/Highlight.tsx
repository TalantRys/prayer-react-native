import { COLORS } from '@shared/styles';
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  Modal,
  Pressable,
  PressableProps,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';

export type HighlightLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type HighlightContextType = {
  active: boolean;
  setActive: React.Dispatch<React.SetStateAction<boolean>>;
  layout: HighlightLayout | null;
  setLayout: React.Dispatch<React.SetStateAction<HighlightLayout | null>>;
  content: React.ReactNode;
  setContent: React.Dispatch<React.SetStateAction<React.ReactNode>>;
  wrapperStyle: ViewStyle | undefined;
  setWrapperStyle: React.Dispatch<
    React.SetStateAction<ViewStyle | undefined>
  >;
};

const HighlightContext = createContext<HighlightContextType | null>(null);

export const useHighlight = () => {
  const context = useContext(HighlightContext);
  if (!context) {
    throw new Error(
      'useHighlight has to be used within <Highlight>',
    );
  }
  return context;
};

export const resolvePressableStyle = (
  style: PressableProps['style'],
  pressed: boolean,
): ViewStyle | undefined => {
  if (!style) {
    return undefined;
  }
  const resolved =
    typeof style === 'function' ? style({ pressed }) : style;
  return StyleSheet.flatten(resolved) as ViewStyle | undefined;
};

export const HighlightOverlay = () => {
  const { active, setActive, layout, content, wrapperStyle } = useHighlight();

  if (!active || !layout) {
    return null;
  }

  const { x, y, width, height } = layout;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => setActive(false)}
    >
      <View style={styles.overlay} pointerEvents="box-none">
        <Pressable
          style={styles.backdrop}
          onPress={() => setActive(false)}
          accessibilityRole="button"
          accessibilityLabel="Dismiss edit"
        />
        <View
          pointerEvents="box-none"
          style={[
            styles.highlight,
            wrapperStyle,
            { top: y, left: x, width, height },
          ]}
        >
          {content}
        </View>
      </View>
    </Modal>
  );
};

const Highlight = ({ children }: PropsWithChildren) => {
  const [active, setActive] = useState(false);
  const [layout, setLayout] = useState<HighlightLayout | null>(null);
  const [content, setContent] = useState<React.ReactNode>(null);
  const [wrapperStyle, setWrapperStyle] = useState<ViewStyle | undefined>();

  useEffect(() => {
    if (!active) {
      setLayout(null);
      setContent(null);
      setWrapperStyle(undefined);
    }
  }, [active]);

  return (
    <HighlightContext.Provider
      value={{
        active,
        setActive,
        layout,
        setLayout,
        content,
        setContent,
        wrapperStyle,
        setWrapperStyle,
      }}
    >
      {children}
    </HighlightContext.Provider>
  );
};

export default Highlight;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.primary[800],
    opacity: 0.8,
  },
  highlight: {
    position: 'absolute',
  },
});
