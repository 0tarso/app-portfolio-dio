import { StyleSheet } from "react-native";

import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.BACKGROUND_BOTTOM_TAB,
    paddingBottom: 60,
    paddingTop: 20,
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
})