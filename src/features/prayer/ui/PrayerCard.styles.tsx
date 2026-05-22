import { COLORS, RADIUS, TYPOGRAPHY, cards } from "@shared/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  wrapper: {
    ...cards.wrapper
  },
  pressed: {
    boxShadow: COLORS.shadow2,
  },
  highlight: {
    boxShadow: COLORS.shadow2,
  },
  icon: {
    width: 24,
    height: 47,
    borderRadius: RADIUS.radius3,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  field: {
    ...TYPOGRAPHY.headline2Medium,
  },
  info: {
    flexDirection: 'row',
    gap: 12,
  },
  info__stats: {},
  button: {
    marginLeft: 20,
  },
});
