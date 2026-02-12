import LoginForm from '@/components/LoginForm';

export default function DriverLoginPage() {
    return (
        <LoginForm
            targetRole="driver"
            title="Driver Portal"
            subtitle="Manage your vehicle, trips, and earnings."
        />
    );
}
