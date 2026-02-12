import LoginForm from '@/components/LoginForm';

export default function GuideLoginPage() {
    return (
        <LoginForm
            targetRole="guide"
            title="Guide Access"
            subtitle="Connect with travelers and manage your tours."
        />
    );
}
