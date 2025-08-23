import React, { useState } from "react";
import uploadToCloudinary from "./cloudinaryUpload.js"; // Import the upload function

const ImageUploader = () => {
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = (event) => {
    setImage(event.target.files[0]); // Save the selected file
  };

  const handleUpload = async () => {
    if (image) {
      const url = await uploadToCloudinary(image); // Upload and get the URL
      setImageUrl(url); // Save the URL to state
    } else {
      alert("Please select a file first!");
    }
  };

  return (
    <>
    <p></p>
    <div>
      <h1>Upload an Image</h1>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      {imageUrl && (
        <div>
          <h2>Uploaded Image:</h2>
          <img src={imageUrl} alt="Uploaded" style={{ width: "300px" }} />
        </div>
      )}
    </div>
    </>
  );
};

export default ImageUploader;
