import LoginForm from '@/components/LoginForm';

export default function TouristLoginPage() {
    return (
        <LoginForm
            targetRole="tourist"
            title="Tourist Login"
            subtitle="Access your travel feed, bookings, and saved guides."
        />
    );
}
