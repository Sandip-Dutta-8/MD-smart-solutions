import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true
    },
    service: {
        type: String,
        required: [true, 'Service is required'],
        enum: [
            'Appliance Repair Service',
            'Heating, Ventilating & Air Conditioning (HVAC)',
            'Home Appliance Repair',
            'AC Repair',
            'Air Conditioner Service',
            'Fridge Service',
            'Refrigerator Repair',
            'Chimney Repair & Cleaning',
            'Microwave Oven Repair',
            'Water Geyser Repair'
        ]
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'completed', 'cancelled'],
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);