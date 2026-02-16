import { useState } from 'react';

interface BuildPanelProps {
    step: number;
    onSuccess: () => void;
}

export default function BuildPanel({ step, onSuccess }: BuildPanelProps) {
    const [copyText, setCopyText] = useState('');
    const [status, setStatus] = useState<'idle' | 'worked' | 'error'>('idle');

    const handleCopy = () => {
        navigator.clipboard.writeText(copyText);
        alert('Copied to clipboard!');
    };

    const handleArtifactSaved = (type: 'worked' | 'error') => {
        setStatus(type);
        if (type === 'worked') {
            localStorage.setItem(`rb_step_${step}_artifact`, 'true');
            onSuccess();
            window.dispatchEvent(new CustomEvent('rb-artifact-change'));
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Copy This Into Lovable
                </label>
                <textarea
                    className="w-full h-32 p-2 border rounded-md font-mono text-sm"
                    value={copyText}
                    onChange={(e) => setCopyText(e.target.value)}
                    placeholder="Paste code or instructions here..."
                />
            </div>
            <button onClick={handleCopy} className="kn-btn kn-btn--secondary w-full">
                Copy
            </button>
            <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer" className="kn-btn kn-btn--primary w-full text-center block">
                Build in Lovable
            </a>
            <div className="grid grid-cols-2 gap-2">
                <button onClick={() => handleArtifactSaved('worked')} className={`kn-btn ${status === 'worked' ? 'kn-btn--success' : 'kn-btn--secondary'} text-sm`}>
                    It Worked
                </button>
                <button onClick={() => handleArtifactSaved('error')} className={`kn-btn ${status === 'error' ? 'kn-btn--danger' : 'kn-btn--secondary'} text-sm`}>
                    Error
                </button>
            </div>
            <button
                className="kn-btn kn-btn--secondary w-full text-sm"
                onClick={() => alert('Screenshot feature coming soon!')}
            >
                Add Screenshot
            </button>
        </div>
    );
}
