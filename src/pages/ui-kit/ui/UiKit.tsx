import { ChatSendButton } from '@features/comment';
import { Desk } from '@features/desk';
import { PrayButton, PrayerCard } from '@features/prayer';
import { HeaderTitle } from '@react-navigation/elements';
import { AppRoutes } from '@shared/constants';
import { COLORS, RADIUS, SPACING } from '@shared/styles';
import {
  Arrow,
  Back,
  BackButton,
  Check,
  CheckSubscribe,
  Close,
  CloseButton,
  Exit,
  ExitButton,
  EyeClosed,
  EyeOpen,
  LongPress,
  MyDesk,
  Nonetwork,
  PaperAirplane,
  Plus,
  PlusButton,
  PrayArms,
  Profile,
  Search,
  Sketch,
  SubscribeButton,
  Subscribers,
  Trash,
  UIButton,
  UILink,
  UILoader,
  UIText,
  UsersDesks,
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
  longTapEdit: {
    gap: 10,
    alignItems: 'flex-start',
    paddingVertical: SPACING.space2,
    paddingHorizontal: SPACING.space4,
    borderRadius: RADIUS.radius5,
    backgroundColor: COLORS.primary[100],
  },
  longTapActionDelete: {
    borderTopRightRadius: RADIUS.radius5,
    borderBottomRightRadius: RADIUS.radius5,
  },
});

export default function UiKit() {
  const [isSubscribed, setIsSubscribed] = useState(true);
  const handleSubscribed = () => setIsSubscribed(state => !state);

  const [fieldValue, setFieldValue] = useState('For family');

  function testFieldChange(value: string) {
    setFieldValue(value);
    console.log('value', fieldValue);
  }

  function testCardDelete(id: number) {
    console.log(`Card ${id} deleted`);
  }

  return (
    <ScrollView style={styles.main}>
      <View style={styles.Block}>
        <HeaderTitle style={styles.Title}>Buttons</HeaderTitle>

        <UIText variant={'headline1Semibold'}>Primary</UIText>
        <UIButton>Confirm</UIButton>
        <UIButton state={'loading'}>Confirm</UIButton>
        <UIButton disabled>Confirm</UIButton>
        <UIButton state={'exit'}>Confirm</UIButton>

        <UIText variant={'headline1Semibold'}>Secondary</UIText>
        <UIButton variant={'secondary'}>Follow</UIButton>
        <UIButton variant={'secondary'} state={'loading'}>
          Follow
        </UIButton>
        <UIButton variant={'secondary'} disabled>
          Follow
        </UIButton>

        <UIText variant={'headline1Semibold'}>Subscribe button</UIText>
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

        <UIText variant={'headline1Semibold'}>Text button</UIText>
        <UILink screen={AppRoutes.LogIn}>Log in</UILink>
        <UILink screen={AppRoutes.LogIn} disabled={true}>
          Log in
        </UILink>

        <UIText variant={'headline1Semibold'}>Icon buttons</UIText>
        <View style={styles.flex}>
          <View>
            <PlusButton />
            <PlusButton state={'loading'} />
            <PlusButton disabled={true} />
          </View>
          <View>
            <ChatSendButton />
            <ChatSendButton state={'loading'} />
            <ChatSendButton disabled={true} />
          </View>
          <View>
            <PrayButton />
            <PrayButton state={'loading'} />
            <PrayButton disabled={true} />
          </View>
          <View>
            <BackButton />
            <BackButton state={'loading'} />
            <BackButton disabled={true} />
          </View>
          <View>
            <ExitButton />
            <ExitButton state={'loading'} />
            <ExitButton disabled={true} />
          </View>
          <View>
            <CloseButton />
            <CloseButton state={'loading'} />
            <CloseButton disabled={true} />
          </View>
        </View>

        <UIText variant={'headline1Semibold'}>Long tap edit</UIText>
        <View style={{ backgroundColor: COLORS.primary[400], padding: 10 }}>
          <LongPress>
            <LongPress.Wrapper
              style={styles.longTapEdit}
              swipeActionStyle={styles.longTapActionDelete}
              onCardDelete={() => testCardDelete(1)}
            >
              <LongPress.Field
                value={fieldValue}
                onFieldChange={testFieldChange}
              />
            </LongPress.Wrapper>
          </LongPress>
        </View>

        <UIText variant={'headline1Semibold'}>Prayer cards</UIText>
        <View style={styles.Block}>
          <PrayerCard
            data={{ title: 'For family', members: 100, complete: 1000 }}
            onPrayerCardDelete={() => testCardDelete(1)}
          />
          <PrayerCard
            color={'yellow'}
            data={{ title: 'For family', members: 100, complete: 1000 }}
            showButton={false}
            onPrayerCardDelete={() => testCardDelete(2)}
          />
          <PrayerCard
            color={'orange'}
            data={{ title: 'For family', members: 100, complete: 1000 }}
            onPrayerCardDelete={() => testCardDelete(3)}
          />
        </View>

        <UIText variant={'headline1Semibold'}>Desk cards</UIText>
        <View style={styles.Block}>
          <Desk
            deskTitle={'Larisa’s desk'}
            onDeskDelete={() => testCardDelete(4)}
          />
          <Desk
            onDeskDelete={() => testCardDelete(5)}
            deskTitle={'Larisa’s desk'}
            disabled={true}
          />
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
