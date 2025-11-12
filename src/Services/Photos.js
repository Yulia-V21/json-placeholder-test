import server from "./Server";
export const fetchPhotos = () => server.get("/photos");
