import { withCardWrapper } from '@shared/ui';
import { InjectedFieldType } from '@shared/ui/withCardWrapper';
import React, { useState } from 'react';
import { styles } from './Desk.styles';

interface DeskProps extends InjectedFieldType {
  deskTitle: string;
  disabled?: boolean;
}

const Desk = ({ deskTitle, disabled, Field }: DeskProps) => {
  const [title, setTitle] = useState(deskTitle);

  return (
    Field && (
      <Field
        value={title}
        onFieldChange={setTitle}
        maxLength={20}
        style={[styles.field, disabled && styles.disabled]}
      />
    )
  );
};

export default withCardWrapper(Desk, ({ disabled }) => ({
  disabled,
  style: ({ pressed }) => [pressed && styles.pressed],
}));
