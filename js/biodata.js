// Fallback to provide `window.biodata` when opening the page via file://
// This makes `biodata.html` render without needing a local server.
if(!window.biodata){
    window.biodata = {
        name: "Sammitha Raj",
        dob: "06-10-2003",
        gender: "Female",
        nationality: "Indian",
        father: "GT Rajesh",
        mother: "Vanitha KM"
    };
}
