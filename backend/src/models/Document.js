import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      index: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['facture', 'recu', 'photo_terrain', 'document_technique', 'autre'],
      default: 'autre',
    },
    title: {
      type: String,
      trim: true,
    },
    url: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      trim: true,
    },
    size: {
      type: Number,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

documentSchema.index({ project: 1, createdAt: -1 });

export default mongoose.model('Document', documentSchema);
