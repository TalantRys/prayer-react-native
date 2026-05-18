import { COLORS, TYPOGRAPHY } from '@shared/styles';
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
} from 'react-native';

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

const LongPress = ({ children }: PropsWithChildren) => {
  const [edit, setEdit] = useState(false);

  return (
    <LongPressContext.Provider value={{ edit, setEdit }}>
      {children}
    </LongPressContext.Provider>
  );
};

const Wrapper = ({ children, ...props }: PressableProps) => {
  const { setEdit } = useLongPressContext();

  return (
    <Pressable {...props} onLongPress={() => setEdit(true)}>
      {children}
    </Pressable>
  );
};

interface FieldProps extends TextInputProps {
  onFieldChange?: (value: string) => void;
}
const Field = ({ value, onFieldChange, style, ...props }: FieldProps) => {
  const { edit, setEdit } = useLongPressContext();

  const inputRef = useRef<TextInput>(null);
  useEffect(() => {
    if (edit) {
      inputRef.current?.focus();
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
