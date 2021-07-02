import React from "react";
import { StyleSheet, View, Text } from "react-native";
import PropTypes from "prop-types";

export default function Weather({ temp }) {
  return <View style={styles.container}>
    <Text>{temp}</Text>
  </View>
}

Weather.propTypes = {
  temp: PropTypes.number.isRequired,
  //getting the condition names
  condition: PropTypes.oneOf(["Thunderstorm", "Drizzle", "Rain", "Snow", "Atmosphere", "Clouds", "Clear", "Haze", "Mist", "Smoke", "Fog", "Dust", "Sand", "Ash", "Squail", "Tornado"]).isRequired
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: "center"
  }
})