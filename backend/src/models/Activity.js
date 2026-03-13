import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      index: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    farmerRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    activityType: {
      type: String,
      enum: [
        'irrigation',
        'fertilisation',
        'traitement_phytosanitaire',
        'inspection',
        'visite',
        'appel',
        'recommandation',
        'maladie_plante',
        'ravageur',
        'incident',
        'rendez_vous',
        'autre',
      ],
      required: true,
    },
    title: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    photos: [
      {
        type: String,
      },
    ],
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

activitySchema.index({ project: 1, date: -1 });
activitySchema.index({ author: 1, date: -1 });
activitySchema.index({ farmerRef: 1, date: -1 });

export default mongoose.model('Activity', activitySchema);
