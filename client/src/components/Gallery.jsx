import React, { useState, useCallback, useEffect } from "react";
import PhotoGallery from "react-photo-gallery";
import Carousel, { Modal, ModalGateway } from "react-images";
import Header from "./Header";
import { api } from "../lib/api";

export default function Gallery(){

    const [currentImage, setCurrentImage] = useState(0);
    const [viewerIsOpen, setViewerIsOpen] = useState(false);

    const [photos, setPhotos] = useState([]);
    useEffect(() => {
      async function loadGallery() {
        try {
          const response = await api.get("/gallery");
          setPhotos(response.data);
        } catch (error) {
          console.log(error);
        }
      }

      loadGallery();
    }, []);

  const openLightbox = useCallback((event, { photo, index }) => {
    setCurrentImage(index);
    setViewerIsOpen(true);
  }, []);

  const closeLightbox = () => {
    setCurrentImage(0);
    setViewerIsOpen(false);
  };

    return(
    <div>
    <Header showSearchBar={false}/>
      <PhotoGallery photos={photos} onClick={openLightbox} />
      <ModalGateway>
        {viewerIsOpen ? (
          <Modal onClose={closeLightbox}>
            <Carousel
              currentIndex={currentImage}
              views={photos.map(x => ({
                ...x,
                srcset: x.srcSet,
                caption: x.title
              }))}
            />
          </Modal>
        ) : null}
      </ModalGateway>
    </div>
    );
}
