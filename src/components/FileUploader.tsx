'use client'

import { CircleArrowDown, RocketIcon } from 'lucide-react'
import React, {useCallback} from 'react'
import {useDropzone} from 'react-dropzone'

function FileUploader() {
    const onDrop = useCallback((acceptedFiles: File[]) => {
        // Do something with the files
        console.log(acceptedFiles);
    }, [])
      const {getRootProps, getInputProps, isDragActive, isFocused} = useDropzone({onDrop})

    
      return (
        <div className='p-10 flex flex-col gap-4 max-w-7xl mx-auto ' >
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
        </div>
       
      )
}

export default FileUploader;
