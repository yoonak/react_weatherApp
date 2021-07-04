import React from 'react';
import { Alert } from "react-native";
import axios from "axios"
import Loading from "./Loading";
import * as Location from "expo-location";
import Api from "./api";
import Weather from "./Weather";
import 'intl';
import 'intl/locale-data/jsonp/en';

export default class extends React.Component {
  state = {
    isLoading: true
  }
  async getWeather(latitude, longitude) {
    //calling api
    const {
      data: {
        name, 
        main: { temp, humidity, feels_like },
        weather,
        sys: { country },
        timestamp
      }
    } = await axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${Api}&units=metric`)
    //'Api' is a personal api key 

    const timestampFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(timestamp) 
    // change format : error on android device
    
    this.setState({
      isLoading: false,
      condition: weather[0].main,
      description: weather[0].description,
      img: weather[0].icon,
      temp, 
      feels_like,
      humidity,
      name,
      country,
      date: timestampFormat
    })

  }
  async getLocation() {
    //getting the location 
    try {
      await Location.requestForegroundPermissionsAsync();
      const { coords: { latitude, longitude } } = await Location.getCurrentPositionAsync()
      this.getWeather(latitude, longitude)
      // this.setState({ isLoading: false })
    } catch (error) {
      Alert.alert("Can't find you", "So sad")
    }
  }
  componentDidMount() {
    this.getLocation()
  }
  render() {
    const { isLoading, temp, humidity, condition, description, name, country, date, img, feels_like } = this.state;
    //displaying temperature
    return isLoading ? <Loading /> : <Weather name={name} country={country} temp={Math.round(temp)} humidity={humidity} condition={condition} description={description} date={date} img={img} feels_like={feels_like} />; 
  }
}

