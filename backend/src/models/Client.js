import mongoose from 'mongoose';

const clientSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    cultures: [
      {
        type: String,
        trim: true,
      },
    ],
    relationshipStatus: {
      type: String,
      enum: ['actif', 'inactif', 'prospect'],
      default: 'actif',
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

clientSchema.index({ company: 1, farmer: 1 }, { unique: true });

export default mongoose.model('Client', clientSchema);
