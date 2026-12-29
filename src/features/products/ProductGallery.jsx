import { useEffect, useState } from "react";

export default function ProductGallery({ images = [], titre = "" }) {
  const liste = images.length > 0 ? images : ["https://picsum.photos/seed/shoplite/600/600"];
  const [indexActif, setIndexActif] = useState(0);

  useEffect(() => {
    setIndexActif(0);
  }, [images]);

  return (
    <div className="gallery">
      <div className="gallery__main">
        <img src={liste[indexActif]} alt={`${titre} - vue ${indexActif + 1}`} />
      </div>

      {liste.length > 1 && (
        <div className="gallery__thumbs">
          {liste.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => setIndexActif(idx)}
              className={`gallery__thumb ${idx === indexActif ? "is-active" : ""}`}
              aria-label={`Afficher la miniature ${idx + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}