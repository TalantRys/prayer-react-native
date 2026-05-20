import { COLORS } from '@shared/styles';
import { UIText, withCardWrapper } from '@shared/ui';
import {
  InjectedFieldType,
  InjectedWrapperPropsType,
} from '@shared/ui/withCardWrapper';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import PrayButton from './PrayButton';
import { styles } from './PrayerCard.styles';

type PrayerDataType = {
  title: string;
  members: number;
  complete: number;
};

interface PrayerCardProps {
  color?: keyof typeof COLORS.card;
  showButton?: boolean;
  data: PrayerDataType;
}

const wrapperProps: InjectedWrapperPropsType = {
  style: ({ pressed }) => [pressed && styles.pressed],
};

const onPrayerCardDelete = () => {
  console.log('Card deleted');
};

const PrayerCard = ({
  color = 'blue',
  data,
  showButton = true,
  Field,
}: PrayerCardProps & InjectedFieldType) => {
  const [title, setTitle] = useState(data.title);

  const memoizedColor = useMemo(
    () => ({
      backgroundColor: COLORS.card[color],
    }),
    [color],
  );

  const members = data.members > 99 ? '99+' : data.members;
  const complete = data.complete > 999 ? '999+' : data.complete;
  return (
    <>
      <View style={[memoizedColor, styles.icon]} />
      <View style={styles.content}>
        {Field && (
          <Field
            style={styles.field}
            value={title}
            onFieldChange={setTitle}
            maxLength={20}
          />
        )}
        <View style={styles.info}>
          <UIText variant={'body4Regular'}>
            Members{' '}
            <UIText style={styles.info__stats} variant={'body3Bold'}>
              {members || 0}
            </UIText>
          </UIText>
          <UIText variant={'body4Regular'}>
            Complete{' '}
            <UIText style={styles.info__stats} variant={'body3Bold'}>
              {complete || 0}
            </UIText>
          </UIText>
        </View>
      </View>
      {showButton && <PrayButton style={styles.button} />}
    </>
  );
};

export default withCardWrapper(PrayerCard, wrapperProps, onPrayerCardDelete);
