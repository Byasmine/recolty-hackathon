import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    poste: {
      type: String,
      trim: true,
    },
    dailySalary: {
      type: Number,
      required: true,
      min: 0,
    },
    daysWorked: {
      type: Number,
      default: 0,
      min: 0,
    },
    phone: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['actif', 'inactif'],
      default: 'actif',
    },
    advances: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

employeeSchema.index({ project: 1 });

export default mongoose.model('Employee', employeeSchema);
