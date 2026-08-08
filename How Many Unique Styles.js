function uniqueStyles(albums) {
    return new Set(albums.join(",").split(",")).size
} //Set ==> Delete the repeted and still the unique
console.log(uniqueStyles(
    [
        "Dub,Dancehall",
        "Industrial,Heavy Metal",
        "Techno,Dubstep",
        "Synth-pop,Euro-Disco",
        "Industrial,Techno,Minimal"
    ]
))