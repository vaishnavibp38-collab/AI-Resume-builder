import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                Build a Resume That <br />
                <span className="text-accent">Gets Read.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl">
                Premium, ATS-optimized resumes designed for software engineers.
                Simple, clean, and intentional.
            </p>
            <button
                onClick={() => navigate('/builder')}
                className="kn-btn kn-btn--primary px-12 py-6 text-xl font-bold hover:scale-105 transition-transform"
            >
                Start Building
            </button>
        </div>
    );
}
