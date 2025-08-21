import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.BACKGROUND_APP,
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 10
  },
  title: {
    color: colors.WHITE_TEXT,
    fontFamily: 'OverpassBold',
    fontSize: 36,
    paddingLeft: 10
  }
})