import { ref } from "vue";

export function useUploadPhoto() {
  const file = ref(null);
  const previewUrl = ref(null);

  const handleFileUpload = (event) => {
    const uploadedFile = event.target.files[0];
    previewImage(uploadedFile);
  };

  const previewImage = (imageFile) => {
    file.value = imageFile;
    previewUrl.value = URL.createObjectURL(imageFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files[0];
    previewImage(droppedFile);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  return {
    file,
    previewUrl,
    handleFileUpload,
    handleDrop,
    handleDragOver,
  };
}
