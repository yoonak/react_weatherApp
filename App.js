import React from 'react';
import { Alert } from "react-native";
import axios from "axios"
import Loading from "./Loading";
import * as Location from "expo-location";
import Api from "./api";
import Weather from "./weather";

export default class extends React.Component {
  state = {
    isLoading: true
  }
  async getWeather(latitude, longitude) {
    //calling api
    const {
      data: {
        main: { temp },
        weather
      }
    } = await axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${Api}&units=metric`)

    this.setState({
      isLoading: false,
      condition: weather[0].main,
      temp
    })

  }
  async getLocation() {
    //getting the location 
    try {
      await Location.requestForegroundPermissionsAsync();
      const { coords: { latitude, longitude } } = await Location.getCurrentPositionAsync()
      this.getWeather(latitude, longitude)
      this.setState({ isLoading: false })
    } catch (error) {
      Alert.alert("Can't find you", "So sad")
    }
  }
  componentDidMount() {
    this.getLocation()
  }
  render() {
    const { isLoading, temp, condition } = this.state;
    //displaying temperature
    return isLoading ? <Loading /> : <Weather temp={Math.round(temp)} condition={condition} />; 
  }
}

