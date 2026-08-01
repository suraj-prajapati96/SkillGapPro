import { useState, useContext } from "react";
import { toast } from "react-hot-toast";
import api from "../api/axiosInstance";
import { studentApi } from "../api/studentApi";
import { AuthContext } from "../context/AuthContext";

export default function FileUpload() {
  const { userData } = useContext(AuthContext); // ✅ FIX
  const dbUser = userData;

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  // 📁 Handle file selection
  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);

    if (selected.type.startsWith("image")) {
      setPreview(URL.createObjectURL(selected));
    } else {
      setPreview(null);
    }
  };

  // 🚀 Upload file
  const handleUpload = async () => {
    if (!file) return toast.error("Please select a file");

    if (!dbUser?.id) {
      return toast.error("User not loaded");
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      // 🔥 Upload to backend
      const res = await api.post("/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const fileUrl = res.data;

      // 🔥 Save to DB
      if (file.type.startsWith("image")) {
        await studentApi.updatePhoto(dbUser.id, fileUrl);
      } else {
        await studentApi.updateResume(dbUser.id, fileUrl);
      }

      toast.success("File uploaded successfully 🎉");

      setFile(null);
      setPreview(null);
    } catch (err) {
      console.error(err);
      toast.error("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-xl p-5 mt-4 shadow-lg">
      {/* Title */}
      <h3 className="text-white font-semibold mb-4 text-sm">
        📤 Upload Resume / Profile Image
      </h3>

      {/* Input */}
      <input
        type="file"
        onChange={handleChange}
        className="mb-4 block w-full text-sm text-gray-400
                   file:mr-3 file:py-2 file:px-4
                   file:rounded-lg file:border-0
                   file:text-sm file:font-semibold
                   file:bg-brand-600 file:text-white
                   hover:file:bg-brand-500"
      />

      {/* Preview */}
      {preview && (
        <div className="mb-4">
          <img
            src={preview}
            alt="preview"
            className="w-24 h-24 rounded-lg object-cover border border-dark-500"
          />
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleUpload}
        disabled={loading}
        className="w-full py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload File 🚀"}
      </button>
    </div>
  );
}
