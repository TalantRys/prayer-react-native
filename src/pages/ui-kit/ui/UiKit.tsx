import { HeaderTitle } from '@react-navigation/elements';
import { COLORS, SPACING, TYPOGRAPHY } from '@shared/styles';
import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import {
  Arrow,
  Back,
  CheckSubscribe,
  Check,
  Close,
  Exit,
  EyeClosed,
  EyeOpen,
  LoadingLargeDark,
  LoadingLargeWhite,
  LoadingMediumDark,
  LoadingMediumWhite,
  MyDesk,
  Nonetwork,
  PaperAirplane,
  Plus,
  PrayArms,
  Profile,
  Search,
  Sketch,
  Subscribers,
  Trash,
  UsersDesks,
} from '@shared/ui';

const styles = StyleSheet.create({
  Title: {
    fontSize: 40,
    marginBottom: SPACING.space5,
  },
  Typography: {
    marginBottom: SPACING.space8,
  },
  Icons: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.space3,
    // backgroundColor: 'white',
  },
  text: {
    ...TYPOGRAPHY.title1Bold,
    color: COLORS.primary[700],
  },
});

export default function UiKit() {
  return (
    <ScrollView
      style={{
        padding: 20,
      }}
    >
      <View style={styles.Typography}>
        <HeaderTitle style={styles.Title}>Typography</HeaderTitle>

        <Text style={styles.text}>Title 1_Bold_28pt</Text>
        <Text style={TYPOGRAPHY.title2SemiBold}>Title 2_SemiBold_28pt</Text>

        <Text style={TYPOGRAPHY.headline1Semibold}>
          Headline 1_Semibold_20pt
        </Text>
        <Text style={TYPOGRAPHY.headline2Medium}>Headline 2_Medium_18pt</Text>
        <Text style={TYPOGRAPHY.headline3Regular}>Headline 3_Regular_18pt</Text>
        <Text style={TYPOGRAPHY.headline4Semibold}>
          Headline 4_Semibold_16pt
        </Text>

        <Text style={TYPOGRAPHY.body1Medium}>Body1_Medium_16pt</Text>
        <Text style={TYPOGRAPHY.body2Regular}>Body2_Regular_16pt</Text>
        <Text style={TYPOGRAPHY.body3Bold}>Body3_Bold_14pt</Text>
        <Text style={TYPOGRAPHY.body4Regular}>Body4_Regular_14pt</Text>

        <Text style={TYPOGRAPHY.caption1Regular}>Caption1_Regular_12pt</Text>
      </View>

      <View>
        <HeaderTitle style={styles.Title}>Icons</HeaderTitle>
        <View style={styles.Icons}>
          <Back />
          <CheckSubscribe />
          <Check />
          <Close />
          <Exit />
          <EyeClosed />
          <EyeOpen />
          <LoadingLargeDark />
          <LoadingLargeWhite />
          <LoadingMediumDark />
          <LoadingMediumWhite />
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
