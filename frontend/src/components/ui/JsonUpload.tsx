import { useState, useRef } from 'react'
import Button from './Button'
import { CloudArrowUpIcon } from '@heroicons/react/24/outline'

interface JsonUploadProps {
    fileUpload: (data: unknown) => void;
}

export default function JsonUpload({ fileUpload }: JsonUploadProps) {
    const [fileName, setFileName] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const inputFileRef = useRef<HTMLInputElement>(null);

    const handleFile = async(file?: File) => {
        if (!file) return;

        if (!file.name.endsWith(".json")) {
            alert("Please upload a JSON file.");
            return;
        }

        try {
            const text = await file.text();
            const data = JSON.parse(text);

            setFileName(file.name);
            fileUpload(data);
        } catch {
            alert("Invalid JSON file. Please check your file.");
        }
        
    }

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        handleFile(file);
    }

    return (
        <div
            onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
        >
            <input
                ref={inputFileRef}
                type="file"
                accept=".json,application/json"
                onChange={(e) => handleFile(e.target.files?.[0])}
                className='hidden'
            />

            <CloudArrowUpIcon className="h-10 w-10 text-purple-500 justify-self-center" />

            {fileName ? (
                <p className="text-sm text-gray-700">
                    Uploaded: <strong>{fileName}</strong>
                </p>
            ) : (
                <>
                    <p>Drop your JSON file here </p>
                    <p className="text-sm text-gray-400">
                        or
                        <Button
                            name="browse"
                            onClick={() => inputFileRef.current?.click()}
                            className="text-purple-500 hover:text-purple-400 ml-1"
                        />
                         to upload
                    </p>
                </>
            )}

            <p className="text-xs text-gray-400 mt-3">
                Supported format: JSON
            </p>
        </div>
    )
}