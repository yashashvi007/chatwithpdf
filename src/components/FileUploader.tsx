'use client'

import { CheckCircleIcon, CircleArrowDown, HammerIcon, RocketIcon, SaveIcon } from 'lucide-react'
import React, {JSX, useCallback, useEffect} from 'react'
import {useDropzone} from 'react-dropzone'
import useUpload, { StatusText } from '../../hooks/useUpload';
import { useRouter } from 'next/navigation';

function FileUploader() {
    const {progress, status, fileId, handleUpload} = useUpload() as { progress: number | null; status: StatusText; fileId: string | null; handleUpload: (file: File) => Promise<void> };
    const router = useRouter()

    console.log(progress, "progress");

    useEffect(()=> {
        if(fileId){
            router.push(`/dashboard/files/${fileId}`)
        }
    }, [fileId, router]);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        // Do something with the files
        const file = acceptedFiles[0];
        if(file) {
            // uppload
            await handleUpload(file);
        } else {
            // do nothing
        }
    }, [])

    const statusIcon: {
        [key in StatusText]: JSX.Element
    } = {
        [StatusText.UPLOADING]: (
            <RocketIcon className='h-20 w-20 text-indigo-600' />
        ),
        [StatusText.UPLOADED]: (
            <CheckCircleIcon className='h-20 w-20 text-indigo-600' />
        ),
        [StatusText.SAVING]: (
            <SaveIcon className='h-20 w-20 text-indigo-600' />
        ),
        [StatusText.GENERATING]: (
            <HammerIcon className='h-20 w-20 text-indigo-600 animate-bounce' />
        )
    }

      const {getRootProps, getInputProps, isDragActive, isFocused} = useDropzone({onDrop, 
       accept: {
         "application/pdf": [".pdf"]
         },
        maxFiles: 1
       })

       const uploadInProgress = progress !== null && progress >= 0 && progress <= 100
    
      return (
        <div className='p-10 flex flex-col gap-4 max-w-7xl mx-auto ' >
            {uploadInProgress && (
                <div className='mt-2 flex flex-col justify-center items-center gap-5' >
                    <div className={`radial-progress bg-indigo-300 text-white border-indigo-600 border-4 ${
                        progress === 100 &&  "hidden"
                    }`} 
                      role='progressbar'
                      style={{
                        "--value": progress.toString(),
                        "--size": "12em",
                        "--thickness": "1.3rem"
                      } as React.CSSProperties}
                    >
                        {progress} %
                    </div>

               
                    {
                        // @ ts-ignore
                        statusIcon[status!]
                    }

                    {/* @ts-ignore */}
                    <p className='text-indigo-600 animate-pulse' >{status}</p>
                </div>
            )}
            {!uploadInProgress && (
            <div {...getRootProps()} className={`border border-2 border-dashed border-indigo-600 text-center rounded-lg w-[90%] h-96 flex items-center justify-center text-center ${isFocused || isDragActive ? 'bg-indigo-300' : 'bg-indigo-100'}`}  > 
                <input {...getInputProps()}  />
                <div className='flex flex-col items-center justify-center' >
                    {
                    isDragActive ? (
                        <>
                            <RocketIcon className='h-20 w-20 animate-ping' />
                            <p>Drop the files here ...</p> 
                        </>
                    ):
                    <>
                        <CircleArrowDown className='h-20 w-20 animate-bounce' />
                        <p>Drag  drop some files here, or click to select files</p>
                    </>
                    }
                </div>
            </div>
            )}
        </div>
    )
}

export default FileUploader;
