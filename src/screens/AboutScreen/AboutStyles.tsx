import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.BACKGROUND_APP,
    height: '100%',
  },
  scrollViewText: {
    backgroundColor: colors.BACKGROUND_APP,
    paddingHorizontal: 20,
    paddingTop: 20,
    height: '100%',
    paddingBottom: 100
  },
  title: {
    color: colors.WHITE_TEXT,
    fontFamily: 'OverpassBold',
    fontSize: 24
  },
  text: {
    fontFamily: 'OverpassRegular',
    color: colors.WHITE_TEXT,
    marginBottom: 10
  }
})