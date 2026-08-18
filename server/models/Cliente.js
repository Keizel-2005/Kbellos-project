import mongoose from 'mongoose';

const clienteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      default: '',
      trim: true
    },

    notes: {
      type: String,
      default: '',
      trim: true
    },

    lastVisit: {
      type: String,
      default: 'Nuevo'
    }
  },
  {
    timestamps: true
  }
);

const Cliente = mongoose.model(
  'Cliente',
  clienteSchema
);

export default Cliente;