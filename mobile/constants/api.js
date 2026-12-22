// export const API_URL = "http://localhost:5001/api";

import Constants from "expo-constants";

// The address of the PC running Expo (e.g. "192.168.1.5:8081") — strip the port
const host = Constants.expoConfig?.hostUri?.split(":")[0] ?? "localhost";

export const API_URL = `http://${host}:5001/api`;

console.log("API_URL:", API_URL);