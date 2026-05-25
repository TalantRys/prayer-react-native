import { UIInput } from '@shared/ui';
import { ComponentProps, FunctionComponent } from 'react';
import ChatSendButton from './ChatSendButton';
import { styles } from './CommentInput.styles';

interface CommentInputProps {
  onSubmit: () => void;
}
const CommentInput: FunctionComponent<
  ComponentProps<typeof UIInput> & CommentInputProps
> = props => {
  return (
    <UIInput
      {...props}
      style={styles.input}
      fieldStyle={styles.field}
      placeholder={'Enter your comment'}
      renderRightIcon={({ isEmpty, disabled }) =>
        isEmpty || disabled ? undefined : (
          <ChatSendButton onPress={() => props.onSubmit()} />
        )
      }
    />
  );
};

export default CommentInput;
