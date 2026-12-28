
// List of all songs included in the rando, feel free to add to this, just follow the formatting and add to the bottom
// { name: "song name", artist: "song artist", img:"images/songs/image.png", newgroundsid: "id (leave blank if none)"},
// Examples Below

const songs = [
    // With ID
    { name: "Wall", artist: "Good Kid", img: "images/songs/wall.png", newgroundsid: "1478966"},

    // Without ID
    { name: "Universal Collapse", artist: "DM DOKURO", img: "images/songs/universal-collapse.png", newgroundsid: ""},

    // Main Levels
    { name: "Stereo Madness", artist: "ForeverBound", img: "images/songs/stereo-madness.png", newgroundsid: "500476"},
    { name: "Back On Track", artist: "DJVI", img: "images/songs/back-on-track.png", newgroundsid: "522654" },
    { name: "Polargeist", artist: "Step", img: "images/songs/polargeist.png", newgroundsid: "523561" },
    { name: "Dry Out", artist: "DJVI", img: "images/songs/dry-out.png", newgroundsid: "498543" },
    { name: "Base After Base", artist: "DJVI", img: "images/songs/base-after-base.png", newgroundsid: "404997" },
    { name: "Can't Let Go", artist: "DJVI", img: "images/songs/cant-let-go.png", newgroundsid: "485351" },
    { name: "Jumper", artist: "Waterflame", img: "images/songs/jumper.png", newgroundsid: "168734" },
    { name: "Time Machine", artist: "Waterflame", img: "images/songs/time-machine.png", newgroundsid: "291458" },
    { name: "Cycles", artist: "DJVI", img: "images/songs/cycles.png", newgroundsid: "529148" },
    { name: "xStep", artist: "DJVI", img: "images/songs/xstep.png", newgroundsid: "516735" },
    { name: "Clutterfunk", artist: "Waterflame", img: "images/songs/clutterfunk.png", newgroundsid: "505816" },
    { name: "Theory of Everything", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "350290" },
    { name: "Electroman Adventures", artist: "Waterflame", img: "images/songs/electroman-adventures.png", newgroundsid: "479319" },
    { name: "Clubstep", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "396093" },
    { name: "Electrodynamix", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "368392" },
    { name: "Hexagon Force", artist: "Waterflame", img: "images/songs/hexagon-force.png", newgroundsid: "568699" },
    { name: "Blast Process", artist: "Waterflame", img: "images/songs/blast-process.png", newgroundsid: "507560" },
    { name: "Theory of Everything 2", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "790340" },
    { name: "Geometrical Dominator", artist: "Waterflame", img: "images/songs/geometrical-dominator.png", newgroundsid: "641172" },
    { name: "Deadlocked", artist: "F-777", img: "images/songs/deadlocked.png", newgroundsid: "503731" },

    { name: "Madeleine (ft. Loupe)", artist: "Good Kid", img: "images/songs/madelein.png", newgroundsid: "1380231" },
]

songs.sort((a, b) => a.name.localeCompare(b.name));