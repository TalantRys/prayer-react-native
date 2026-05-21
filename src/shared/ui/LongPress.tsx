import { cards, COLORS, TYPOGRAPHY } from '@shared/styles';
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Platform,
  Pressable,
  PressableProps,
  StatusBar,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated from 'react-native-reanimated';
import Highlight, {
  HighlightOverlay,
  resolvePressableStyle,
  useHighlight,
} from './Highlight';
import { Trash } from './icons';

type LongPressContextType = {
  edit: boolean;
  setEdit: React.Dispatch<React.SetStateAction<boolean>>;
};

const LongPressContext = createContext<LongPressContextType | null>(null);

const useLongPressContext = () => {
  const context = useContext(LongPressContext);
  if (!context) {
    throw new Error(
      'useLongPressContext has to be used within <LongPressContext.Provider>',
    );
  }
  return context;
};

const LongPressProvider = ({ children }: PropsWithChildren) => {
  const { active, setActive } = useHighlight();

  return (
    <LongPressContext.Provider value={{ edit: active, setEdit: setActive }}>
      {children}
      <HighlightOverlay />
    </LongPressContext.Provider>
  );
};

const LongPress = ({ children }: PropsWithChildren) => {
  return (
    <Highlight>
      <LongPressProvider>{children}</LongPressProvider>
    </Highlight>
  );
};

interface WrapperProps extends Omit<PressableProps, 'children'> {
  children: React.ReactNode;
  onCardDelete: () => void;
  swipeActionStyle?: TouchableOpacityProps['style'];
  highlightStyle?: StyleProp<ViewStyle>;
}

const Wrapper = ({
  children,
  swipeActionStyle,
  onCardDelete,
  highlightStyle,
  style,
  onLongPress,
  ...props
}: WrapperProps) => {
  const { edit, setEdit } = useLongPressContext();
  const { setLayout, setContent, setWrapperStyle } = useHighlight();

  const containerRef = useRef<View>(null);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);

  useEffect(() => {
    if (edit) {
      setContent(children);
      setWrapperStyle(
        StyleSheet.flatten([
          resolvePressableStyle(style, false),
          StyleSheet.flatten(highlightStyle),
        ]) as ViewStyle,
      );
    }
  }, [children, edit, highlightStyle, setContent, setWrapperStyle, style]);

  const handleLongPress: PressableProps['onLongPress'] = event => {
    const statusBarHeight = StatusBar.currentHeight || 0;
    containerRef.current?.measureInWindow((x, y, width, height) => {
      // Apply the offset ONLY on Android
      const correctedY = Platform.OS === 'android' ? y + statusBarHeight : y;

      setPlaceholderHeight(height);
      setLayout({ x, y: correctedY, width, height });
      setEdit(true);
    });
    onLongPress?.(event);
  };

  return (
    <ReanimatedSwipeable
      enabled={!edit}
      friction={2}
      overshootRight={false}
      enableTrackpadTwoFingerGesture
      containerStyle={[cards.swipeable]}
      renderRightActions={() => (
        <RightAction
          swipeActionStyle={swipeActionStyle}
          onCardDelete={onCardDelete}
        />
      )}
    >
      {edit ? (
        <View style={{ height: placeholderHeight }} />
      ) : (
        <View ref={containerRef} collapsable={false}>
          <Pressable {...props} style={style} onLongPress={handleLongPress}>
            {children}
          </Pressable>
        </View>
      )}
    </ReanimatedSwipeable>
  );
};

function RightAction({
  onCardDelete,
  swipeActionStyle,
}: Pick<WrapperProps, 'swipeActionStyle' | 'onCardDelete'>) {
  return (
    <Reanimated.View style={[cards.rightActionView]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onCardDelete}
        style={[cards.rightAction, swipeActionStyle]}
      >
        <Trash width={20} height={20} style={cards.rightActionIcon} />
      </TouchableOpacity>
    </Reanimated.View>
  );
}

interface FieldProps extends TextInputProps {
  onFieldChange?: (value: string) => void;
}

const Field = ({ value, onFieldChange, style, ...props }: FieldProps) => {
  const { edit, setEdit } = useLongPressContext();

  const inputRef = useRef<TextInput>(null);
  useEffect(() => {
    if (edit) {
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(focusTimer);
    }
  }, [edit]);

  const handleChange = (newValue: string) => {
    if (onFieldChange) {
      onFieldChange(newValue);
    }
  };

  return !edit ? (
    <Text style={[styles.text, style]}>{value}</Text>
  ) : (
    <TextInput
      {...props}
      ref={inputRef}
      editable={edit}
      style={[styles.textInput, style]}
      value={value}
      onChangeText={handleChange}
      onBlur={() => setEdit(false)}
    />
  );
};

LongPress.Wrapper = Wrapper;
LongPress.Field = Field;
export default LongPress;

const styles = StyleSheet.create({
  text: {
    ...TYPOGRAPHY.headline1Semibold,
    color: COLORS.primary[800],
  },
  textInput: {
    ...TYPOGRAPHY.headline1Semibold,
    color: COLORS.primary[800],
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
});
