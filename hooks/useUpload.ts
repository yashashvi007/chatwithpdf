'use client'

import { useUser } from "@clerk/nextjs";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { db, storage } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

export enum StatusText {
    UPLOADING="UPLOADING File...",
    UPLOADED="File uploaded successfully",
    SAVING="Saving file to database",
    GENERATING="Generating ai embeddings, This will take few sex..."
}

export type Status = StatusText[keyof StatusText]

function useUpload() {
    const [progress, setProgress] = useState<number | null>(null);
    const [fileId, setFileId] = useState<string | null>(null);
    const [status, setStatus] = useState<Status | null>(null);

    const {user} = useUser();

    const handleUpload = async (file: File) => {
        if (!file || !user) {
            console.error("Missing file or user");
            return;
        }

        console.log("Starting upload for user:", user.id);
        console.log("File details:", { name: file.name, size: file.size, type: file.type });

        try {
            const fileIdToUploadTo = uuidv4();
            console.log("Generated file ID:", fileIdToUploadTo);

            const storageRef = ref(
                storage,
                `users/${user.id}/files/${fileIdToUploadTo}`
            );

            console.log("Storage reference:", storageRef.fullPath);
            const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on("state_changed", (snapshot)=> {
            const percent = Math.round(
                (snapshot.bytesTransferred / snapshot.totalBytes) * 100
            )

            setStatus(StatusText.UPLOADING);
            setProgress(percent);
        }, (error)=> {
            console.error("Upload error:", error);
            setStatus(null);
            setProgress(null);
        }, async ()=> {
            try {
                console.log("Upload completed successfully");
                setStatus(StatusText.UPLOADED);
                const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref)
                console.log("Download URL:", downloadUrl);

                setStatus(StatusText.SAVING)
                console.log("Saving to Firestore...");
                await setDoc(doc(db, "users", user.id, 'files', fileIdToUploadTo), {
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    downloadUrl: downloadUrl,
                    ref: uploadTask.snapshot.ref.fullPath,
                    createdAt: new Date()
                })
                console.log("Saved to Firestore successfully");

                setStatus(StatusText.GENERATING);
                setFileId(fileIdToUploadTo);
            } catch (error) {
                console.error("Error in upload completion:", error);
                setStatus(null);
                setProgress(null);
            }
        })
        } catch (error) {
            console.error("Error starting upload:", error);
            setStatus(null);
            setProgress(null);
        }
    }

    return {fileId, status, progress, handleUpload};
}

export default useUpload;