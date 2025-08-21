import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  backgroundContainer: {
    backgroundColor: colors.BACKGROUND_APP
  },
  container: {
    backgroundColor: colors.HEADER_BACKGROUND,
    // height: 200,
    width: '100%',
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 10,
    // paddingHorizontal: 20,
    paddingTop: 70,
    overflow: 'hidden'
  },
  topArea: {
    flexDirection: 'row',
    width: '100%'

  },
  imageContainer: {
    // borderWidth: 2,
    // borderColor: 'red',
    // flexGrow: 1,
    width: '35%',
    alignItems: 'center',
    justifyContent: "flex-end"
  },
  imageTemplate: {
    backgroundColor: 'blue',
    width: 100,
    height: 100,
    borderRadius: 200,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 20
  },
  image: {
    resizeMode: 'contain',
    width: '100%',
    marginTop: 40
  },
  titleContainer: {
    flex: 1,
    // borderWidth: 2,
    // borderColor: 'blue',
    justifyContent: 'flex-end'
  },
  titleText: {
    fontFamily: "OverpassBlack",
    fontSize: 24,
    color: colors.HEADER_FONT
  },
  emailText: {
    fontFamily: "OverpassRegular",
    fontSize: 16,
    lineHeight: 20,
    marginLeft: 2
  },
  linksContainer: {
    height: 90,
    // backgroundColor: 'blue'
  }
})