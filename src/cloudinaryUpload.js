import axios from "axios";

const uploadToCloudinary = async (file) => {
  const CLOUD_NAME = "dmsfbnqhc"; // Replace with your Cloudinary cloud name
  const UPLOAD_PRESET = "udvewp8g"; // Replace with your upload preset name

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      formData
    );
    console.log("Image uploaded:", response.data.secure_url);
    return response.data.secure_url; // This is the image URL
  } catch (err) {
    console.error("Error uploading to Cloudinary:", err);
  }
};


export default uploadToCloudinary