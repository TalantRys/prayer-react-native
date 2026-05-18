import React, { ComponentProps, ComponentType } from 'react';
import LongPress from './LongPress';
import { cards } from '@shared/styles';

export type InjectedWrapperPropsType = ComponentProps<typeof LongPress.Wrapper>;
export type InjectedFieldType = { Field?: typeof LongPress.Field };

export default function withCardWrapper<P>(
  Element: ComponentType<P & InjectedFieldType>,
  wrapperProps?: InjectedWrapperPropsType,
) {
  return (props: P) => {
    const wrapperStyle = (pressed: boolean) =>
      typeof wrapperProps?.style === 'function'
        ? wrapperProps?.style({ pressed })
        : wrapperProps?.style;

    const field: typeof LongPress.Field = fieldProps => (
      <LongPress.Field {...fieldProps} />
    );
    return (
      <LongPress>
        <LongPress.Wrapper
          {...wrapperProps}
          style={({ pressed }) => [
            cards.wrapper,
            wrapperStyle && wrapperStyle(pressed),
          ]}
        >
          <Element {...props} Field={field} />
        </LongPress.Wrapper>
      </LongPress>
    );
  };
}
