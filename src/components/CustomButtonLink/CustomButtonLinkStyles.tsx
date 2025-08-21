import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.BUTTON_LINK_BACKGROUND,
    padding: 10,
    borderRadius: 25,
    minWidth: 120,
    height: 45,
    borderColor: colors.BUTTON_LINK_BORDER,
    borderWidth: 1,
    elevation: 5,
    marginHorizontal: 5
  },
  buttonText: {
    textAlign: 'center',
    fontFamily: 'OverpassBold',
    fontSize: 14,
  }
})