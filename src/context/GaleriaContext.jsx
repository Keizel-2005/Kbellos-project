import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import {
  gallery as initialGallery
} from '../data/mockData';

const GaleriaContext = createContext();

const STORAGE_KEY = 'kbellos_galeria';


export function GaleriaProvider({ children }) {


  const [gallery, setGallery] = useState(() => {

    try {

      const savedGallery =
        localStorage.getItem(STORAGE_KEY);

      if (savedGallery) {

        return JSON.parse(savedGallery);

      }

      return initialGallery || [];

    } catch (error) {

      console.error(
        'Error al cargar la galería:',
        error
      );

      return initialGallery || [];

    }

  });

  useEffect(() => {

    try {

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(gallery)
      );

    } catch (error) {

      console.error(
        'Error al guardar la galería:',
        error
      );

    }

  }, [gallery]);


  const addImage = (imageData) => {

    const newImage = {

      id: Date.now(),

      title: imageData.title,

      category: imageData.category,

      image: imageData.image,

      description:
        imageData.description || '',

      status:
        imageData.status || 'Publicado'

    };


    setGallery((currentGallery) => [

      ...currentGallery,

      newImage

    ]);


    return newImage;

  };


  const updateImage = (
    id,
    updatedData
  ) => {

    setGallery((currentGallery) =>

      currentGallery.map((image) =>

        image.id === id

          ? {
              ...image,
              ...updatedData
            }

          : image

      )

    );

  };


  const deleteImage = (id) => {

    setGallery((currentGallery) =>

      currentGallery.filter(
        (image) =>
          image.id !== id
      )

    );

  };


  const getImageById = (id) => {

    return gallery.find(
      (image) =>
        image.id === id
    );

  };


  return (

    <GaleriaContext.Provider
      value={{
        gallery,
        addImage,
        updateImage,
        deleteImage,
        getImageById
      }}
    >

      {children}

    </GaleriaContext.Provider>

  );

}


export function useGaleria() {

  return useContext(
    GaleriaContext
  );

}