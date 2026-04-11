function initMap(){
(Latitude,Longitude,zoom level);

const map = L.map('map').setView([5.1234, 9.5678],13);

L.titleLayer('https://{s}.title.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution: 'openStreetMap'
}).addTo(map);


const marker = L.marker([5.1234,95678]).addTo(map);
marker.bindPopup("<b>Last seen:</b> Main Library<br>Reported:2mins ago").openPopup();
}

initMap();