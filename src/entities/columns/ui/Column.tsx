import { Columns } from '@shared/api';
import { LongPress } from '@shared/ui';
import React, { useState } from 'react';
import { styles } from './Column.styles';

interface ColumnProps {
  id: Columns['id'] | string;
  title: Columns['title'];
  disabled?: boolean;
  onColumnDelete: () => void;
}

const Column = ({
  id,
  title: columnTitle,
  disabled,
  onColumnDelete,
}: ColumnProps) => {
  const [title, setTitle] = useState(columnTitle);
  return (
    <LongPress>
      <LongPress.Wrapper
        id={id.toString()}
        disabled={disabled}
        onCardDelete={onColumnDelete}
        style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
      >
        <LongPress.Field
          value={title}
          onFieldChange={setTitle}
          maxLength={20}
          style={[styles.field, disabled && styles.disabled]}
        />
      </LongPress.Wrapper>
    </LongPress>
  );
};

export default Column;
