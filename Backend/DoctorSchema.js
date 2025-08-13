import mongoose from 'mongoose';

const AvailabilitySchema = new mongoose.Schema({
  day: String,
  time: String,
  status: String
});

const DoctorSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  experience: Number,
  clinic: String,
  location: String,
  fee: Number,
  availability: [AvailabilitySchema],
  sources: [String]
});

export default mongoose.model('Doctordatas', DoctorSchema);




