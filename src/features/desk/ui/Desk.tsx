import { LongPress } from '@shared/ui';
import React, { useState } from 'react';
import { styles } from './Desk.styles';

interface DeskProps {
  deskTitle: string;
  disabled?: boolean;
  onDeskDelete: () => void;
}
const Desk = ({ deskTitle, disabled, onDeskDelete }: DeskProps) => {
  const [title, setTitle] = useState(deskTitle);
  return (
    <LongPress>
      <LongPress.Wrapper
        disabled={disabled}
        onCardDelete={onDeskDelete}
        highlightStyle={styles.highlight}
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

export default Desk;
