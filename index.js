const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3124;

app.use(cors());
app.use(express.json());

// Extended Afrobeats Data with Images, Bio & More
const afrobeats = [
  {
    id: 1,
    artist: "Burna Boy",
    genre: "Afrofusion",
    bio: "Damini Ebunoluwa Ogulu, known professionally as Burna Boy, is a Nigerian singer, songwriter, and record producer. He rose to stardom in 2012 after releasing 'Like to Party'.",
    year_active: "2010 - Present",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Burna_Boy_2021.jpg",
    songs: ["Last Last", "Gbona", "Anybody", "Ye"]
  },
  {
    id: 2,
    artist: "Wizkid",
    genre: "Afrobeat / Afropop",
    bio: "Ayodeji Ibrahim Balogun, known professionally as Wizkid, is one of Africa’s biggest music stars. He gained recognition with his 2011 debut album 'Superstar'.",
    year_active: "2009 - Present",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/00/Wizkid_GQ_2021.png",
    songs: ["Essence", "Ojuelegba", "Fever", "Come Closer"]
  },
  {
    id: 3,
    artist: "Davido",
    genre: "Afrobeat / Afropop",
    bio: "David Adedeji Adeleke, popularly known as Davido, is a Nigerian-American singer, songwriter, and record producer. He is known for his energetic style and global hits.",
    year_active: "2011 - Present",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/65/Davido_2022.png",
    songs: ["Fall", "If", "Unavailable", "Dami Duro"]
  },
  {
    id: 4,
    artist: "Asake",
    genre: "Afrobeat / Amapiano",
    bio: "Ahmed Ololade, known professionally as Asake, is a Nigerian singer and songwriter signed to YBNL Nation. He became widely known in 2020 with 'Mr. Money'.",
    year_active: "2020 - Present",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Asake_2023.png",
    songs: ["Sungba", "Peace Be Unto You", "Lonely At The Top", "Amapiano"]
  },
  {
    id: 5,
    artist: "Tems",
    genre: "Afrobeat / RnB",
    bio: "Temilade Openiyi, better known as Tems, is a Nigerian singer and songwriter. She gained global fame after featuring on Wizkid’s 'Essence' and Drake’s 'Fountains'.",
    year_active: "2018 - Present",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Tems_2021.png",
    songs: ["Free Mind", "Damages", "Essence (with Wizkid)", "Higher"]
  }
];

// Routes
app.get("/", (req, res) => {
  res.send("🎶 Welcome to the Extended Afrobeats Music API with Images & More!");
});

// Get all artists
app.get("/artists", (req, res) => {
  res.json(afrobeats.map(({ id, artist, image }) => ({ id, artist, image })));
});

// Get all songs
app.get("/songs", (req, res) => {
  const songs = afrobeats.flatMap(item => item.songs);
  res.json(songs);
});

// Get single artist by ID
app.get("/artist/:id", (req, res) => {
  const artist = afrobeats.find(a => a.id === parseInt(req.params.id));
  if (!artist) return res.status(404).json({ message: "Artist not found" });
  res.json(artist);
});

// Search artist by name
app.get("/search/:name", (req, res) => {
  const name = req.params.name.toLowerCase();
  const results = afrobeats.filter(a => a.artist.toLowerCase().includes(name));
  if (results.length === 0) return res.status(404).json({ message: "No match found" });
  res.json(results);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Afrobeats API running on http://localhost:${PORT}`);
});
