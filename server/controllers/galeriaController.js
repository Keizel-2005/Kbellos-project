import cloudinary from '../config/cloudinary.js';

export const uploadImage = async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({

        success: false,

        message:
          'No se recibió ninguna imagen.'

      });

    }


    const result =
      await new Promise(
        (resolve, reject) => {

          const uploadStream =
            cloudinary.uploader.upload_stream(

              {
                folder:
                  'k-bellos/galeria'
              },

              (error, result) => {

                if (error) {

                  reject(error);

                } else {

                  resolve(result);

                }

              }

            );


          uploadStream.end(
            req.file.buffer
          );

        }
      );


    res.status(201).json({

      success: true,

      message:
        'Imagen subida correctamente.',

      data: {

        url:
          result.secure_url,

        publicId:
          result.public_id

      }

    });

  } catch (error) {

    console.error(
      'Error al subir imagen:',
      error
    );

    res.status(500).json({

      success: false,

      message:
        'No se pudo subir la imagen.'

    });

  }

};