export default function Proof() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[500px] p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🔒</span>
            </div>
            <h2 className="text-2xl font-bold mb-4">Proof & Artifacts</h2>
            <p className="text-gray-500 max-w-md">
                This area will store your project artifacts, deployment links, and verifiable proof of build.
                Coming soon in the next step.
            </p>
        </div>
    );
}
