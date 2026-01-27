import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { NextResponse } from 'next/server';

// GET - Fetch all bookings (for admin)
export async function GET(request) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const limit = parseInt(searchParams.get('limit')) || 100;
        const page = parseInt(searchParams.get('page')) || 1;

        let query = {};
        if (status && status !== 'all') {
            query.status = status;
        }

        const skip = (page - 1) * limit;

        const bookings = await Booking.find(query)
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip(skip);

        const total = await Booking.countDocuments(query);

        return NextResponse.json({
            success: true,
            data: bookings,
            pagination: {
                total,
                page,
                limit,
                pages: Math.ceil(total / limit)
            }
        }, { status: 200 });

    } catch (error) {
        console.error('Error fetching bookings:', error);
        return NextResponse.json({
            success: false,
            error: 'Failed to fetch bookings'
        }, { status: 500 });
    }
}

// POST - Create new booking
export async function POST(request) {
    try {
        await connectDB();

        const body = await request.json();
        const { fullName, phoneNumber, email, service } = body;

        // Validation
        if (!fullName || !phoneNumber || !service) {
            return NextResponse.json({
                success: false,
                error: 'Full name, phone number, and service are required'
            }, { status: 400 });
        }

        // Create new booking
        const booking = await Booking.create({
            fullName,
            phoneNumber,
            email: email || undefined,
            service,
            status: 'pending'
        });

        return NextResponse.json({
            success: true,
            data: booking,
            message: 'Booking created successfully'
        }, { status: 201 });

    } catch (error) {
        console.error('Error creating booking:', error);

        if (error.name === 'ValidationError') {
            return NextResponse.json({
                success: false,
                error: Object.values(error.errors).map(e => e.message).join(', ')
            }, { status: 400 });
        }

        return NextResponse.json({
            success: false,
            error: 'Failed to create booking'
        }, { status: 500 });
    }
}