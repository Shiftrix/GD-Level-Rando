
// List of all songs included in the rando, feel free to add to this, just follow the formatting and add to the bottom
// { name: "song name", artist: "song artist", img:"images/songs/image.png", newgroundsid: "id (leave blank if none)", copyrightFree: true/false},
// Examples Below

const songs = [
    // With ID
    { name: "Wall", artist: "Good Kid", img: "images/songs/wall.png", newgroundsid: "1478966", copyrightFree: true },

    // Without ID
    { name: "Universal Collapse", artist: "DM DOKURO", img: "images/songs/universal-collapse.png", newgroundsid: "793443", copyrightFree: true },

    // Main Levels
    { name: "Stereo Madness", artist: "ForeverBound", img: "images/songs/stereo-madness.png", newgroundsid: "500476", copyrightFree: true },
    { name: "Back On Track", artist: "DJVI", img: "images/songs/back-on-track.png", newgroundsid: "522654", copyrightFree: true },
    { name: "Polargeist", artist: "Step", img: "images/songs/polargeist.png", newgroundsid: "523561", copyrightFree: true },
    { name: "Dry Out", artist: "DJVI", img: "images/songs/dry-out.png", newgroundsid: "498543", copyrightFree: true },
    { name: "Base After Base", artist: "DJVI", img: "images/songs/base-after-base.png", newgroundsid: "404997", copyrightFree: true },
    { name: "Can't Let Go", artist: "DJVI", img: "images/songs/cant-let-go.png", newgroundsid: "485351", copyrightFree: true },
    { name: "Jumper", artist: "Waterflame", img: "images/songs/jumper.png", newgroundsid: "168734", copyrightFree: true },
    { name: "Time Machine", artist: "Waterflame", img: "images/songs/time-machine.png", newgroundsid: "291458", copyrightFree: true },
    { name: "Cycles", artist: "DJVI", img: "images/songs/cycles.png", newgroundsid: "529148", copyrightFree: true },
    { name: "xStep", artist: "DJVI", img: "images/songs/xstep.png", newgroundsid: "516735", copyrightFree: true },
    { name: "Clutterfunk", artist: "Waterflame", img: "images/songs/clutterfunk.png", newgroundsid: "505816", copyrightFree: true },
    { name: "Theory of Everything", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "350290", copyrightFree: true },
    { name: "Electroman Adventures", artist: "Waterflame", img: "images/songs/electroman-adventures.png", newgroundsid: "479319", copyrightFree: true },
    { name: "Clubstep", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "396093", copyrightFree: true },
    { name: "Electrodynamix", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "368392", copyrightFree: true },
    { name: "Hexagon Force", artist: "Waterflame", img: "images/songs/hexagon-force.png", newgroundsid: "568699", copyrightFree: true },
    { name: "Blast Process", artist: "Waterflame", img: "images/songs/blast-process.png", newgroundsid: "507560", copyrightFree: true },
    { name: "Theory of Everything 2", artist: "dj-Nate", img: "images/songs/theory-of-everything.png", newgroundsid: "790340", copyrightFree: true },
    { name: "Geometrical Dominator", artist: "Waterflame", img: "images/songs/geometrical-dominator.png", newgroundsid: "641172", copyrightFree: true },
    { name: "Deadlocked", artist: "F-777", img: "images/songs/deadlocked.png", newgroundsid: "503731", copyrightFree: true },

    { name: "Madeleine (ft. Loupe)", artist: "Good Kid", img: "images/songs/madelein.png", newgroundsid: "1380231", copyrightFree: true },
    { name: "Summer", artist: "Good Kid", img: "images/songs/summer.png", newgroundsid: "1303104", copyrightFree: true },
    { name: "Nomu", artist: "Good Kid", img: "images/songs/nomu.png", newgroundsid: "1171563", copyrightFree: true },
    { name: "Feral Amalgamation", artist: "DM DOKURO", img: "images/songs/feral-amalgamation.png", newgroundsid: "793442", copyrightFree: true },
]

songs.sort((a, b) => a.name.localeCompare(b.name));