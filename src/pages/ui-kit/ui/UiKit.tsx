import { HeaderTitle } from '@react-navigation/elements';
import { AppRoutes } from '@shared/constants';
import { COLORS, SPACING } from '@shared/styles';
import {
  Arrow,
  Back,
  Check,
  CheckSubscribe,
  Close,
  Exit,
  EyeClosed,
  EyeOpen,
  MyDesk,
  Nonetwork,
  PaperAirplane,
  Plus,
  PrayArms,
  Profile,
  Search,
  Sketch,
  Subscribers,
  UIText,
  Trash,
  UsersDesks,
  UIButton,
  UILoader,
  SubscribeButton,
  UILink,
  IconButton,
} from '@shared/ui';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export const styles = StyleSheet.create({
  main: {
    padding: 20,
  },
  Title: {
    fontSize: 40,
    marginBottom: SPACING.space5,
  },
  Block: {
    marginBottom: SPACING.space8,
    gap: 10,
  },
  Typography: {
    marginBottom: SPACING.space8,
  },
  flex: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  Icons: {
    marginBottom: SPACING.space3,
    backgroundColor: COLORS.primary[500],
  },
  text: {
    color: COLORS.primary[700],
  },
});

export default function UiKit() {
  const [isSubscribed, setIsSubscribed] = useState(true);
  const handleSubscribed = () => setIsSubscribed(state => !state);

  return (
    <ScrollView style={styles.main}>
      <View style={styles.Block}>
        <HeaderTitle style={styles.Title}>Buttons</HeaderTitle>

        <UIText>Primary</UIText>
        <UIButton>Confirm</UIButton>
        <UIButton state={'loading'}>Confirm</UIButton>
        <UIButton disabled>Confirm</UIButton>
        <UIButton state={'exit'}>Confirm</UIButton>

        <UIText>Secondary</UIText>
        <UIButton variant={'secondary'}>Follow</UIButton>
        <UIButton variant={'secondary'} state={'loading'}>
          Follow
        </UIButton>
        <UIButton variant={'secondary'} disabled>
          Follow
        </UIButton>

        <UIText>Subscribe button</UIText>
        <SubscribeButton subscribed={isSubscribed} onPress={handleSubscribed} />
        <SubscribeButton
          subscribed={isSubscribed}
          onPress={handleSubscribed}
          state={'loading'}
        />
        <SubscribeButton
          subscribed={isSubscribed}
          onPress={handleSubscribed}
          disabled
        />
        <SubscribeButton
          subscribed={!isSubscribed}
          onPress={handleSubscribed}
        />
        <SubscribeButton
          subscribed={!isSubscribed}
          onPress={handleSubscribed}
          state={'loading'}
        />
        <SubscribeButton
          subscribed={!isSubscribed}
          onPress={handleSubscribed}
          disabled
        />

        <UIText>Text button</UIText>
        <UILink screen={AppRoutes.LogIn}>Log in</UILink>
        <UILink screen={AppRoutes.LogIn} disabled={true}>
          Log in
        </UILink>

        <UIText>Icon buttons</UIText>
        <View style={styles.flex}>
          <View>
            <IconButton icon={Plus} />
            <IconButton icon={Plus} state={'loading'} />
            <IconButton icon={Plus} disabled={true} />
          </View>
          <View>
            <IconButton
              icon={PaperAirplane}
              shadow={false}
              size={'xl'}
              radius={'radius4'}
            />
            <IconButton
              icon={PaperAirplane}
              shadow={false}
              size={'xl'}
              radius={'radius4'}
              state={'loading'}
            />
            <IconButton
              icon={PaperAirplane}
              shadow={false}
              size={'xl'}
              radius={'radius4'}
              disabled={true}
            />
          </View>
          <View>
            <IconButton
              icon={PrayArms}
              shadow={false}
              size={'large'}
              variant={'secondary'}
            />
            <IconButton
              icon={PrayArms}
              shadow={false}
              size={'large'}
              variant={'secondary'}
              state={'loading'}
            />
            <IconButton
              icon={PrayArms}
              shadow={false}
              size={'large'}
              variant={'secondary'}
              disabled={true}
            />
          </View>
          <View>
            <IconButton icon={Back} size={'medium'} variant={'tertiary'} />
            <IconButton
              icon={Back}
              size={'medium'}
              variant={'tertiary'}
              state={'loading'}
            />
            <IconButton
              icon={Back}
              size={'medium'}
              variant={'tertiary'}
              disabled={true}
            />
          </View>
          <View>
            <IconButton icon={Exit} size={'medium'} variant={'tertiary'} />
            <IconButton
              icon={Exit}
              size={'medium'}
              variant={'tertiary'}
              state={'loading'}
            />
            <IconButton
              icon={Exit}
              size={'medium'}
              variant={'tertiary'}
              disabled={true}
            />
          </View>
          <View>
            <IconButton icon={Close} size={'small'} variant={'secondary'} />
            <IconButton
              icon={Close}
              size={'small'}
              variant={'secondary'}
              state={'loading'}
            />
            <IconButton
              icon={Close}
              size={'small'}
              variant={'secondary'}
              disabled={true}
            />
          </View>
        </View>
      </View>

      <View style={styles.Typography}>
        <HeaderTitle style={styles.Title}>Typography</HeaderTitle>

        <UIText variant={'title1Bold'} textAlign="right" style={styles.text}>
          Title 1_Bold_28pt
        </UIText>
        <UIText variant={'title2SemiBold'}>Title 2_SemiBold_28pt</UIText>

        <UIText variant={'headline1Semibold'}>Headline 1_Semibold_20pt</UIText>
        <UIText variant={'headline2Medium'}>Headline 2_Medium_18pt</UIText>
        <UIText variant={'headline3Regular'}>Headline 3_Regular_18pt</UIText>
        <UIText variant={'headline4Semibold'}>Headline 4_Semibold_16pt</UIText>

        <UIText variant={'body1Medium'}>Body1_Medium_16pt</UIText>
        <UIText variant={'body2Regular'}>Body2_Regular_16pt</UIText>
        <UIText variant={'body3Bold'}>Body3_Bold_14pt</UIText>
        <UIText variant={'body4Regular'}>Body4_Regular_14pt</UIText>

        <UIText variant={'caption1Regular'}>Caption1_Regular_12pt</UIText>
      </View>

      <View>
        <HeaderTitle style={styles.Title}>Icons</HeaderTitle>
        <View style={[styles.Icons, styles.flex]}>
          <Back />
          <CheckSubscribe />
          <Check />
          <Close />
          <Exit />
          <EyeClosed />
          <EyeOpen />
          <UILoader size={'large'} />
          <UILoader size={'medium'} />
          <UILoader size={'medium'} dark={true} />
          <UILoader size={'small'} dark={true} />
          <MyDesk />
          <PaperAirplane />
          <Plus />
          <PrayArms />
          <Profile />
          <Subscribers />
          <Trash />
          <UsersDesks />
          <Nonetwork />
          <Sketch />
          <Search />
          <Arrow />
        </View>
      </View>
    </ScrollView>
  );
}
