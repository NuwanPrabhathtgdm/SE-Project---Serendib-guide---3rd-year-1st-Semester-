import LoginForm from '@/components/LoginForm';

export default function HotelLoginPage() {
    return (
        <LoginForm
            targetRole="hotel_owner"
            title="Hotel Partner"
            subtitle="Manage bookings, room availability, and guest reviews."
        />
    );
}
