import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";

const Weather = () => {
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "648a470f005d2aedff0db0ab73fe56ab";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeatherInfo = async () => {
    try {
      setError("");
      setWeather(null);
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (city.trim() !== "") {
      getWeatherInfo();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          maxWidth: 400,
          borderRadius: 3,
          textAlign: "center",
          background: "linear-gradient(135deg, #6DD5FA, #2980B9)",
          color: "#fff",
        }}
      >
        <Typography variant="h5" gutterBottom fontWeight="bold">
          🌤️ Weather Checker
        </Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          Enter a city name to get the latest weather updates
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="City Name"
            variant="outlined"
            value={city}
            onChange={handleChange}
            required
            sx={{
              bgcolor: "#fff",
              borderRadius: 1,
            }}
          />
          <Button
            type="submit"
            variant="contained"
            sx={{
              bgcolor: "#1E88E5",
              fontWeight: "bold",
              "&:hover": {
                bgcolor: "#1565C0",
              },
            }}
          >
            Search
          </Button>
        </Box>

        {/* Show weather info */}
        {weather && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6">
              {weather.name}, {weather.sys.country}
            </Typography>
            <Typography variant="body1">
              🌡 {weather.main.temp}°C | {weather.weather[0].description}
            </Typography>
            <Typography variant="body2">
              💨 Wind: {weather.wind.speed} m/s | 💧 Humidity:{" "}
              {weather.main.humidity}%
            </Typography>
          </Box>
        )}

        {/* Show error if city not found */}
        {error && (
          <Typography sx={{ mt: 2, color: "yellow" }}>
            ⚠️ {error}
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default Weather;
