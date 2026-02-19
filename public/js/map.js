document.addEventListener("DOMContentLoaded", function () {
    const [lng, lat] = window.listingCoordinates;
    const title = window.listingTitle;

    const map = L.map('map').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    const redCircleIcon = L.divIcon({
        html: '<div class="marker-circle"><i class="fa-regular fa-compass"></i></div>',
        className: '',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });

    const homeCircleIcon = L.divIcon({
        html: '<div class="marker-circle"><i class="fa-solid fa-house"></i></div>',
        className: '',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });

    const marker = L.marker([lat, lng], { icon: redCircleIcon }).addTo(map);

    marker.on('mouseover', function() { this.setIcon(homeCircleIcon); });
    marker.on('mouseout', function() { this.setIcon(redCircleIcon); });

    marker.bindPopup(title).openPopup();
});