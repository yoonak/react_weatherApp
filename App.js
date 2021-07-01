import React from 'react';
import { Alert } from "react-native";
import axios from "axios"
import Loading from "./Loading";
import * as Location from "expo-location";
import Api from "./api"

export default class extends React.Component {
  state = {
    isLoading: true
  }
  async getWeather(latitude, longitude) {
    //calling api 
    const { data } = await axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${Api}&units=metric`)
    console.log(data)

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
    const { isLoading } = this.state;
    return isLoading ? <Loading /> : null; 
  }
}

