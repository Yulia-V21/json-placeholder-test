import server from "./Server";
export const fetchAlbums = () => server.get("/albums");
