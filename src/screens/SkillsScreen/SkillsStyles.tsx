import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.BACKGROUND_APP,
    height: '100%',
    paddingHorizontal: 20,
    paddingTop: 20
  },
  title: {
    fontFamily: "OverpassBlack",
    fontSize: 32,
    color: colors.WHITE_TEXT,
    marginBottom: 5,
    marginTop: 5
  },
  skillsContainer: {
    // paddingHorizontal: 20,

  }
})