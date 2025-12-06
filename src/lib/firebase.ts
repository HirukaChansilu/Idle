import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

import config from "../../firebaseconfig.json";

const firebaseConfig = config;

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
