function updateMap() {
    fetch("/data.json")
    .then(response => response.json())
    .then(rsp => {
        console.log(rsp);
        rsp.data.forEach(element => {
            latitude =element.latitude;
            longitude =element.longitude;
        });
    })
    
}
mapboxgl.accessToken =
  "pk.eyJ1IjoibHVrYXNtYXJ0aW5lbGxpIiwiYSI6ImNpem85dmhwazAyajIyd284dGxhN2VxYnYifQ.HQCmyhEXZUTz3S98FMrVAQ";
var map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v11",
  center: [-98, 38.88],
  minZoom: 2,
  zoom: 3,
});
 mapboxgl.setRTLTextPlugin(
   "https://api.mapbox.com/mapbox-gl-js/plugins/mapbox-gl-rtl-text/v0.2.3/mapbox-gl-rtl-text.js"
 );
 map.addControl(
   new MapboxLanguage({
     defaultLanguage: "ja",
   })
 );
updateMap();
