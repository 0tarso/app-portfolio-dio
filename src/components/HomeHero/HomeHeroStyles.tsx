import { StyleSheet } from "react-native";
import colors from "../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    position: 'relative',
    // flex: 1,
    // borderColor: 'red',
    // borderWidth: 2,
    justifyContent: 'flex-start',
    // backgroundColor: colors.DISABLED_TAB,
    // width: 100,
    height: "90%"
  },
  image: {
    width: "100%",
    height: "100%",
    // height: 'auto',
    resizeMode: 'cover',
    borderRadius: 24,
    elevation: 20,
    filter: [{ saturate: 0.1 }, { contrast: 0.8 }]
  },
  subtitleContainer: {
    elevation: 21,
    position: 'absolute',
    zIndex: 12,
    // backgroundColor: '#abff',
    bottom: 100,
    right: 0,
    left: 0,
    alignItems: 'center'
  },
  subtitle: {
    fontFamily: 'OverpassBlack',
    fontSize: 34,
    textAlign: 'center',
    color: colors.WHITE_TEXT
  },
  role: {
    fontFamily: 'OverpassMedium',
    fontSize: 20,
    marginTop: -10,
    color: colors.WHITE_TEXT
  },
  buttonContainer: {
    elevation: 21,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 20,
    // backgroundColor: 'blue',
    alignItems: 'center'
  },

})