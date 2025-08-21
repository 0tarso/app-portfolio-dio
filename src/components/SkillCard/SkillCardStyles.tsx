import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    paddingVertical: 10,
    // paddingHorizontal: ,
    backgroundColor: colors.SKILL_CARD_BACKGROUND,
    width: 105,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.BUTTON_LINK_BORDER,
    elevation: 10
  },
  imageContainer: {

  },
  image: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
    // borderRadius: 100
  },
  text: {
    fontFamily: 'OverpassMedium',
    color: colors.SKILL_CARD_TEXT,
    fontSize: 12,
    textAlign: 'center'

  }
})