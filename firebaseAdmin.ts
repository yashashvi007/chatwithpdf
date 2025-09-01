import { initializeApp, App, cert } from "firebase-admin/app";
import {  getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const serviceKey = require('@/service_key.json');

let app: App;

if (getApps().length === 0) {
    app = initializeApp({
        credential: cert(serviceKey)
    })
} else {
    app = getApp();
}

const adminDb = getFirestore(app);

export {app as adminApp, adminDb}