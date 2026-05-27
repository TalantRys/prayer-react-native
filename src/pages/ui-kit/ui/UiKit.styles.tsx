import { SPACING, COLORS, RADIUS } from "@shared/styles";
import { StyleSheet } from "react-native";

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