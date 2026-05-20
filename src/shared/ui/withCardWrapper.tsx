import { cards } from '@shared/styles';
import React, { ComponentProps, ComponentType } from 'react';
import { TouchableOpacity } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated from 'react-native-reanimated';
import LongPress from './LongPress';
import { Trash } from './icons';

export type InjectedWrapperPropsType = ComponentProps<typeof LongPress.Wrapper>;
export type InjectedFieldType = { Field?: typeof LongPress.Field };

type GetWrapperProps<P> =
  | InjectedWrapperPropsType
  | ((props: P) => InjectedWrapperPropsType);

export default function withCardWrapper<P>(
  Element: ComponentType<P & InjectedFieldType>,
  getWrapperProps: GetWrapperProps<P>,
  onCardDelete: () => void,
) {
  return (props: P) => {
    const { style, ...wrapperProps } =
      typeof getWrapperProps === 'function'
        ? getWrapperProps(props)
        : getWrapperProps;

    const field: typeof LongPress.Field = fieldProps => (
      <LongPress.Field {...fieldProps} />
    );
    return (
      <ReanimatedSwipeable
        friction={2}
        overshootRight={false}
        enableTrackpadTwoFingerGesture
        containerStyle={[cards.swipeable]}
        renderRightActions={() => <RightAction onCardDelete={onCardDelete} />}
      >
        <LongPress>
          <LongPress.Wrapper
            {...wrapperProps}
            style={state => [
              cards.wrapper,
              typeof style === 'function' ? style(state) : style,
            ]}
          >
            <Element {...props} Field={field} />
          </LongPress.Wrapper>
        </LongPress>
      </ReanimatedSwipeable>
    );
  };
}

function RightAction({ onCardDelete }: { onCardDelete: () => void }) {
  return (
    <Reanimated.View style={[cards.rightActionView]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onCardDelete}
        style={cards.rightAction}
      >
        <Trash width={20} height={20} style={cards.rightActionIcon} />
      </TouchableOpacity>
    </Reanimated.View>
  );
}
