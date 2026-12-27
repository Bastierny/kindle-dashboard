
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Wetterdaten für Walldorf abrufen
    if (url.pathname === "/weather") {
      const api = new URL(
        "https://api.open-meteo.com/v1/forecast"
      );

      api.search = new URLSearchParams({
        latitude: "49.3069",
        longitude: "8.6444",
        current: "temperature_2m,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "Europe/Berlin",
        forecast_days: "4"
      });

      try {
        const response = await fetch(api.toString());

        if (!response.ok) {
          return new Response(
            "Open-Meteo Fehler: HTTP " + response.status,
            { status: 502 }
          );
        }

        return new Response(response.body, {
          status: response.status,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=900"
          }
        });

      } catch (error) {
        return new Response(
          "Fehler: " + error.message,
          { status: 502 }
        );
      }
    }

    // Alle anderen Dateien aus dem Dashboard ausliefern
    return env.ASSETS.fetch(request);
  }
};
