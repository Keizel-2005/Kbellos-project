import mongoose from 'mongoose';

const galeriaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      required: true,
      trim: true
    },

    publicId: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: '',
      trim: true
    },

    status: {
      type: String,
      enum: [
        'Publicado',
        'Oculto'
      ],
      default: 'Publicado'
    }
  },
  {
    timestamps: true
  }
);

const Galeria = mongoose.model(
  'Galeria',
  galeriaSchema
);

export default Galeria;