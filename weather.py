import requests
import json

API_KEY = "72e6c6d1a67c28b4a8e035949348d6a5"  # Your API Key
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

def get_weather(city):
    try:
        # Parameters for API request
        params = {
            "q": city,
            "appid": API_KEY,
            "units": "metric"   # Temperature in Celsius
        }

        # API request
        response = requests.get(BASE_URL, params=params)
        data = response.json()

        # If city found
        if data["cod"] == 200:
            print("\n========== Weather Report ==========")
            print(f"City: {data['name']}")
            print(f"Temperature: {data['main']['temp']} °C")
            print(f"Feels Like: {data['main']['feels_like']} °C")
            print(f"Humidity: {data['main']['humidity']} %")
            print(f"Pressure: {data['main']['pressure']} hPa")
            print(f"Wind Speed: {data['wind']['speed']} m/s")
            print(f"Weather: {dasta['weather'][0]['description'].title()}")
            print("====================================\n")

        # If city not found
        else:
            print("\n❌ City Not Found! Please check spelling.\n")

    except Exception as e:
        print("⚠️ Error:", e)


# Main Program Loop
while True:
    print("\n--- Real-Time Weather App ---")
    city = input("Enter city name (or type 'exit' to quit): ")

    if city.lower() == "exit":
        print("Exiting Weather App... Goodbye!")
        break

    get_weather(city)
