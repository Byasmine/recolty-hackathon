import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    cultureType: {
      type: String,
      trim: true,
    },
    surface: {
      type: Number,
      min: 0,
    },
    startDate: {
      type: Date,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['actif', 'termine', 'en_pause', 'planifie'],
      default: 'actif',
    },
    location: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

projectSchema.index({ owner: 1, name: 1 });

export default mongoose.model('Project', projectSchema);
