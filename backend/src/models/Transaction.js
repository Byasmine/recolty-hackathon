import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['revenu', 'depense'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    category: {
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
    attachmentUrl: {
      type: String,
    },
    linkedTo: {
      type: String,
      enum: ['production', 'employee', 'activity', 'other'],
    },
    linkedId: {
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

transactionSchema.index({ project: 1, date: -1 });
transactionSchema.index({ project: 1, type: 1 });

export default mongoose.model('Transaction', transactionSchema);
