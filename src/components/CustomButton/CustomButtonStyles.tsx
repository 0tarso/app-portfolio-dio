import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.BUTTON_BACKGROUND,
    width: 250,
    borderRadius: 40
  },
  buttonText: {
    color: colors.BUTTON_TEXT,
    fontFamily: 'OverpassBlack',
    textAlign: 'center',
    padding: 15,
    fontSize: 20
  }
})