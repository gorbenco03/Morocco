export interface Event {
  time: string;
  title: string;
  description: string;
  coords?: string;
  address?: string;
}

export interface Day {
  day: number;
  date: string;
  title: string;
  events: Event[];
  tip?: string;
}

export interface Stay {
  period: string;
  location: string;
  name: string;
  address: string;
  price: string;
  rating?: string;
  special?: string;
}

export const tripData = {
  title: "MAROC Road Trip",
  dates: "1 – 5 Martie 2025",
  locations: ["Marrakech", "Tizi n'Tichka", "Aït Benhaddou", "Gorges Dadès", "Todra", "Zagora Sahara", "Cascadele Ouzoud"],
  stays: [
    {
      period: "1–2 Martie",
      location: "Marrakech",
      name: "Riad Tichka",
      address: "Al quaria assiyahiya Zone Nord G5 N37, 40000 Marrakesh, Morocco",
      price: "150 lei / noapte"
    },
    {
      period: "2–3 Martie",
      location: "Gorges du Dadès",
      name: "Gorges View Dades",
      address: "Gorges du Dadès, 45152 Tamellalt, Morocco",
      price: "150 lei / noapte",
      rating: "⭐ 4.9"
    },
    {
      period: "3–4 Martie 🎂",
      location: "Zagora — Sahara",
      name: "Dar Toda",
      address: "Hay draa, 47900 Zagora, Morocco",
      price: "150 lei / noapte",
      special: "✨ Ziua de naștere!"
    },
    {
      period: "4–5 Martie",
      location: "Marrakech",
      name: "Riad Tifor",
      address: "N 73, BoutouiL, rue elgza, Bab Doukkala, Marrakech, Medina, 40000 Marrakesh, Morocco",
      price: "150 lei / noapte"
    }
  ],
  itinerary: [
    {
      day: 1,
      date: "Vineri, 1 Martie",
      title: "✈️ Sosire Marrakech + Seara în Medina",
      events: [
        { time: "17:00", title: "✈️ Aterizare", description: "Marrakech Menara Airport (RAK). Check-in la Riad Tichka.", coords: "31.606389, -8.0325" },
        { time: "18:30", title: "🌅 Jemaa el-Fna", description: "Atmosfera de seară în piața centrală.", coords: "31.625952, -7.989049", address: "Place Jemaa el-Fna, Marrakech 40000" }
      ]
    },
    {
      day: 2,
      date: "Sâmbătă, 2 Martie",
      title: "🏔️ Atlas → Aït Benhaddou → Dadès",
      events: [
        { time: "09:00", title: "🏔️ Pasul Tizi n'Tichka", description: "Cel mai înalt punct (2,260m).", coords: "31.2108, -7.3726" },
        { time: "11:00", title: "🏛️ Aït Benhaddou", description: "Ksar UNESCO, must stop.", coords: "31.047043, -7.131899", address: "Ksar of Ait-Ben-Haddou, Ouarzazate" },
        { time: "14:00", title: "🎬 Ouarzazate", description: "Kasbah Taourirt sau Atlas Studios.", coords: "30.9199934, -6.898567", address: "Avenue Mohammed V, Ouarzazate" },
        { time: "16:30", title: "🏜️ Gorges du Dadès", description: "Cazare la Gorges View Dades.", coords: "31.5546461, -5.9081842" }
      ]
    },
    {
      day: 3,
      date: "Duminică, 3 Martie 🎂",
      title: "🎂 ZIUA TA! Todra → Zagora → SAHARA",
      events: [
        { time: "08:30", title: "🌄 Gorges du Todra", description: "Pereți de 300m înălțime.", coords: "31.5219851, -5.5273977", address: "Gorges du Todra, Tinghir" },
        { time: "13:00", title: "🌴 Panorama Valea Draa", description: "Viewpoint cu 2 milioane de palmieri.", coords: "30.692558, -6.442831" },
        { time: "15:30", title: "⚱️ Tamegroute", description: "Ceramică verde și bibliotecă veche.", coords: "30.270833, -5.698056" },
        { time: "17:00", title: "🏕️ Zagora Desert Camp", description: "Erg Lihoudi Dunes (ATV & Camel Ride).", coords: "30.3364503, -5.8394262" }
      ]
    },
    {
      day: 4,
      date: "Luni, 4 Martie",
      title: "🏜️ Sahara → Ouzoud → Marrakech",
      events: [
        { time: "08:00", title: "🏍️ ATV Sahara", description: "Sesiune la Erg Lihoudi (Sahara Relax).", address: "sahararelax.com" },
        { time: "14:00", title: "💦 Cascada Ouzoud", description: "Cele mai mari cascade (110m).", coords: "32.0151371, -6.7201469", address: "Ouzoud Waterfalls, Province d'Azilal" },
        { time: "20:00", title: "🍽️ Cina Safran", description: "Rezervare confirmată în Medina.", coords: "31.631944, -7.990556", address: "18 Derb Sidi Ahmed Soussi, Marrakech 40000" }
      ]
    },
    {
      day: 5,
      date: "Marți, 5 Martie",
      title: "🌿 Jardin Majorelle → Aeroport",
      events: [
        { time: "08:30", title: "🌿 Jardin Majorelle", description: "Grădina iconică YSL.", coords: "31.641203, -8.0032397", address: "Rue Yves Saint Laurent, Marrakech 40000" },
        { time: "10:30", title: "🛍️ Souks Marrakech", description: "Shopping în inima Medinei.", coords: "31.629722, -7.987778" },
        { time: "17:30", title: "🚖 Transfer Aeroport", description: "Zbor 20:00, ajunge la 17:30.", coords: "31.606389, -8.0325" }
      ]
    }
  ],
  budget: [
    { label: "Cazare", ron: 600, eur: 120 },
    { label: "Transport / Șofer", ron: 750, eur: 150 },
    { label: "Mâncare", ron: 600, eur: 120 },
    { label: "ATV & Activități", ron: 300, eur: 60 },
    { label: "Intrări & Shopping", ron: 250, eur: 50 }
  ]
};
