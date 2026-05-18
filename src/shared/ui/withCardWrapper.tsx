import React, { ComponentProps, ComponentType } from 'react';
import LongPress from './LongPress';
import { cards } from '@shared/styles';

export type InjectedWrapperPropsType = ComponentProps<typeof LongPress.Wrapper>;
export type InjectedFieldType = { Field?: typeof LongPress.Field };

type GetWrapperProps<P> =
  | InjectedWrapperPropsType
  | ((props: P) => InjectedWrapperPropsType);

export default function withCardWrapper<P>(
  Element: ComponentType<P & InjectedFieldType>,
  getWrapperProps: GetWrapperProps<P>,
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
    );
  };
}
