import React from "react";
import { StyleSheet, View, Text, StatusBar, Image } from "react-native";
import PropTypes from "prop-types";
import { LinearGradient } from 'expo-linear-gradient';

const weatherOptions = {
  Thunderstorm: {
    gradient: ["#373B44", "#4286f4"]
  },
  Drizzle: {
    gradient: ["#89F7FE", "#66A6FF"]
  },
  Rain: {
    gradient: ["#00C6FB", "#005BEA"]
  },
  Snow: {
    gradient: ["#7DE2FC", "#B9B6E5"]
  },
  Atmosphere: {
    gradient: ["#89F7FE", "#66A6FF"]
  },
  Clear: {
    gradient: ["#FF7300", "#FEF253"]
  },
  Clouds: {
    gradient: ["#D7D2CC", "#304352"]
  },
  Mist: {
    gradient: ["#4DA0B0", "#D39D38"]
  },
  Dust: {
    gradient: ["#4DA0B0", "#D39D38"]
  },
  Haze: {
    gradient: ["#4DA0B0", "#D39D38"]
  }
}
export default function Weather({ temp, condition, description, humidity, name, country, date, img, feels_like }) {
  const imgUri = {uri: "http://openweathermap.org/img/wn/"+img+"@2x.png"}
  return (
    <LinearGradient
        // Background Linear Gradient
      colors={weatherOptions[condition].gradient}
      style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.firstContainer}>
        <Text style={styles.date}>{date}</Text>
        <Text style={styles.name}>{name}, {country}</Text>
      </View>
      <View style={styles.secondContainer}>
        <Image source={imgUri} style={styles.image} />
        <Text style={styles.temp}>{temp}&deg;C</Text>
      </View>
      <View style={styles.thirdContainer}>
        <Text style={styles.description}>Feels like {feels_like}&deg;C</Text>
        <Text style={styles.description}>Humidity: {humidity}%</Text>
        <Text style={styles.description}>{condition}. {description}.</Text>
      </View>
    </LinearGradient>
  )
}

Weather.propTypes = {
  temp: PropTypes.number.isRequired,
  humidity: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  country: PropTypes.string.isRequired,
  feels_like: PropTypes.number.isRequired,
  img: PropTypes.string.isRequired,
  //getting the condition names
  condition: PropTypes.oneOf(["Thunderstorm", "Drizzle", "Rain", "Snow", "Atmosphere", "Clouds", "Clear", "Haze", "Mist", "Smoke", "Fog", "Dust", "Sand", "Ash", "Squail", "Tornado"]).isRequired,
  description: PropTypes.string.isRequired
}

const styles = StyleSheet.create({
  container: {
    flex: 3
  },
  date: {
    fontSize: 20,
    color: "white",
    marginBottom: 20
  },
  image: {
    width: 100,
    height: 100,
    marginTop: 20
  },
  name: {
    color: "white",
    fontSize: 30,
    fontWeight: "500"
  },
  temp: {
    color: "white",
    fontSize: 30,
    marginTop: -20
  },
  description: {
    color: "white",
    fontSize: 18,
    fontWeight: "500"
  },
  firstContainer: { 
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center"
  },
  secondContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: -50,
    flex: 1
  },
  thirdContainer: { 
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginLeft: 80
  },
})