
const mapElement = document.getElementById("map");

if (mapElement) {
    const mapToken = mapElement.dataset.mapToken;
    const coordinates = JSON.parse(mapElement.dataset.coordinates);
    const location = mapElement.dataset.location;

    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: coordinates,
        zoom: 10,
    });

    const marker = new mapboxgl.Marker({ color: "red" })
        .setLngLat(coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h4>${location}</h4><p>Exact location is provided after booking</p>`)
        )
        .addTo(map);
}
