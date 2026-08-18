import mongoose from 'mongoose';

const citaSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Cliente',
      required: true
    },

    service: {
      type: String,
      required: true,
      trim: true
    },

    date: {
      type: String,
      required: true
    },

    time: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: [
        'Pendiente',
        'Confirmada',
        'Cancelada'
      ],
      default: 'Pendiente'
    },

    notes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500
    }
  },
  {
    timestamps: true
  }
);

const Cita = mongoose.model('Cita', citaSchema);

export default Cita;