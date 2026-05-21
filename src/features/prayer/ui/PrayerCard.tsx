import { COLORS } from '@shared/styles';
import { LongPress, UIText } from '@shared/ui';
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
  onPrayerCardDelete: () => void;
}

const PrayerCard = ({
  color = 'blue',
  data,
  showButton = true,
  onPrayerCardDelete,
}: PrayerCardProps) => {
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
    <LongPress>
      <LongPress.Wrapper
        onCardDelete={onPrayerCardDelete}
        highlightStyle={styles.highlight}
        style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
      >
        <View style={[memoizedColor, styles.icon]} />
        <View style={styles.content}>
          <LongPress.Field
            style={styles.field}
            value={title}
            onFieldChange={setTitle}
            maxLength={20}
          />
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
      </LongPress.Wrapper>
    </LongPress>
  );
};

export default PrayerCard;
