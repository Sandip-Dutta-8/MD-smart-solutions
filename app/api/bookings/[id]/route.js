import { connectDB } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { NextResponse } from 'next/server';

// GET - Fetch single booking
export async function GET(request, { params }) {
    try {
        await connectDB();
        const { id } = await params;

        const booking = await Booking.findById(id);

        if (!booking) {
            return NextResponse.json({
                success: false,
                error: 'Booking not found'
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            data: booking
        }, { status: 200 });

    } catch (error) {
        console.error('Error fetching booking:', error);
        return NextResponse.json({
            success: false,
            error: 'Failed to fetch booking'
        }, { status: 500 });
    }
}

// PATCH - Update booking (mainly for status updates)
export async function PATCH(request, { params }) {
    try {
        await connectDB();
        const { id } = await params;
        const body = await request.json();

        const booking = await Booking.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return NextResponse.json({
                success: false,
                error: 'Booking not found'
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            data: booking,
            message: 'Booking updated successfully'
        }, { status: 200 });

    } catch (error) {
        console.error('Error updating booking:', error);

        if (error.name === 'ValidationError') {
            return NextResponse.json({
                success: false,
                error: Object.values(error.errors).map(e => e.message).join(', ')
            }, { status: 400 });
        }

        return NextResponse.json({
            success: false,
            error: 'Failed to update booking'
        }, { status: 500 });
    }
}

// DELETE - Delete booking
export async function DELETE(request, { params }) {
    try {
        await connectDB();
        const { id } = await params;

        const booking = await Booking.findByIdAndDelete(id);

        if (!booking) {
            return NextResponse.json({
                success: false,
                error: 'Booking not found'
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: 'Booking deleted successfully'
        }, { status: 200 });

    } catch (error) {
        console.error('Error deleting booking:', error);
        return NextResponse.json({
            success: false,
            error: 'Failed to delete booking'
        }, { status: 500 });
    }
}