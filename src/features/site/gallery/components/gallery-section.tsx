import PhotoGallery from "./photo-gallery";
import TitleGallery from "./title-gallery";

export default function Gallery() {
  return (
    <div className="container">
      <TitleGallery />

      <PhotoGallery />
    </div>
  );
}
