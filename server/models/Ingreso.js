import mongoose from 'mongoose';

const ingresoSchema = new mongoose.Schema(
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

    amount: {
      type: Number,
      required: true,
      min: 0
    },

    date: {
      type: String,
      required: true
    },

    paymentMethod: {
      type: String,
      enum: [
        'Efectivo',
        'Tarjeta',
        'SINPE'
      ],
      required: true
    },

    status: {
      type: String,
      enum: [
        'Pagado',
        'Pendiente',
        'Cancelado'
      ],
      default: 'Pagado'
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

const Ingreso = mongoose.model(
  'Ingreso',
  ingresoSchema
);

export default Ingreso;