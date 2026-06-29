from fastapi import FastAPI
import requests
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
import os
from datetime import datetime, timedelta

load_dotenv()
API_KEY = os.getenv("OPENWEATHER_API_KEY")



app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # für lokale Entwicklung okay
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_weather(city: str):
    url = "https://api.openweathermap.org/data/2.5/weather"
    params = {"q": city, "appid": API_KEY, "units": "metric"}
    response = requests.get(url, params=params)
    return response.json()


def get_forecast_tomorrow(city: str):
    url = "https://api.openweathermap.org/data/2.5/forecast"
    params = {"q": city, "appid": API_KEY, "units": "metric"}
    response = requests.get(url, params=params)
    data = response.json()
    
    tomorrow_str = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
    
    forecasts_tomorrow = []
    for entry in data["list"]:
        if entry["dt_txt"].startswith(tomorrow_str):
            forecasts_tomorrow.append({
                "zeit": entry["dt_txt"][11:16],
                "temp": entry["main"]["temp"],
                "beschreibung": entry["weather"][0]["description"]
            })
    
    return forecasts_tomorrow


@app.get("/")
def home():
    return {"message": "Wetter-API läuft!"}


@app.get("/forecast/{city}/week")
def forecast_week(city: str):
    url = "https://api.openweathermap.org/data/2.5/forecast"
    params = {"q": city, "appid": API_KEY, "units": "metric"}
    response = requests.get(url, params=params)
    data = response.json()

    tage = {}

    for entry in data["list"]:
        datum, zeit = entry["dt_txt"].split(" ")

        if zeit == "12:00:00" and datum not in tage:
            tage[datum] = {
                "datum": datum,
                "temp": entry["main"]["temp"],
                "realFeel": entry["main"]["feels_like"],
                "beschreibung": entry["weather"][0]["description"],
                "icon_url": f"https://openweathermap.org/img/wn/{entry['weather'][0]['icon']}@2x.png",
                "wind": f"{entry['wind']['speed']} km/h",
                "pressure": entry["main"]["pressure"],
                "humidity": entry["main"]["humidity"]
            }
    return list(tage.values())


@app.get("/weather/{city}")
def weather(city: str):
    data = get_weather(city)
    icon_code = data["weather"][0]["icon"]

    return {
        "stadt": data["name"],
        "temperatur": data["main"]["temp"],
        "gefuehlt": data["main"]["feels_like"],
        "beschreibung": data["weather"][0]["description"],
        "luftfeuchtigkeit": data["main"]["humidity"],
        "icon_url": f"https://openweathermap.org/img/wn/{icon_code}@4x.png"
    }


@app.get("/forecast/{city}/tomorrow")
def forecast_tomorrow(city: str):
    return get_forecast_tomorrow(city)


