import React from 'react';
import { Link } from 'react-router-dom';
import { allTestsPassed } from '../utils/testChecklist';
import { allArtifactsProvided } from '../utils/proofArtifacts';

interface BuildLayoutProps {
    children: React.ReactNode;
    panel?: React.ReactNode;
    step: number;
    title: string;
}

export default function BuildLayout({ children, panel, step, title }: BuildLayoutProps) {
    const isProofPage = step === 9;

    // Strict Shipped Status Logic
    const steps = [1, 2, 3, 4, 5, 6, 7, 8];
    const allStepsComplete = steps.every(s => localStorage.getItem(`rb_step_${s}_artifact`));
    const testsDone = allTestsPassed();
    const artifactsDone = allArtifactsProvided();
    const isShipped = allStepsComplete && testsDone && artifactsDone;

    return (
        <div className="kn-page">
            <header className="kn-topbar">
                <div className="kn-topbar__left">AI Resume Builder</div>
                <div className="kn-topbar__center">
                    {isProofPage ? 'Final Submission' : `Project 3 — Step ${step} of 8`}
                </div>
                <div className="kn-topbar__right">
                    <span className={`kn-badge ${isShipped ? 'kn-badge--success' : 'kn-badge--primary'}`}>
                        {isShipped ? 'Shipped' : 'In Progress'}
                    </span>
                </div>
            </header>

            <section className="kn-context-header">
                <h1 className="kn-heading">{title}</h1>
                <p className="kn-subtext text-muted">
                    Follow the steps below to build your AI Resume Builder.
                </p>
            </section>

            <main className="kn-main">
                <div className="kn-workspace">
                    {children}
                </div>

                {!isProofPage && (
                    <aside className="kn-panel">
                        <h2 className="kn-panel__title">Build Panel</h2>
                        <div id="build-panel-mount">
                            {panel}
                        </div>
                    </aside>
                )}
            </main>

            <footer className="kn-proof-footer">
                <div className="kn-proof-footer__checklist">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                        <div key={s} className="kn-proof-footer__item">
                            <span
                                className="kn-proof-footer__checkbox"
                                aria-checked={localStorage.getItem(`rb_step_${s}_artifact`) ? "true" : "false"}
                            />
                            <span>Step {s}</span>
                        </div>
                    ))}
                    <div className="kn-proof-footer__item">
                        <span
                            className="kn-proof-footer__checkbox"
                            aria-checked={isProofPage ? "true" : "false"}
                        />
                        <span>Proof</span>
                    </div>
                </div>

                <div className="ml-auto flex gap-4">
                    {step > 1 && (
                        <Link
                            to={step === 9 ? `/rb/08-ship` : `/rb/0${step - 1}-${getStepName(step - 1)}`}
                            className="kn-btn kn-btn--secondary"
                        >
                            Back
                        </Link>
                    )}
                    {step < 8 && (
                        <Link
                            to={`/rb/0${step + 1}-${getStepName(step + 1)}`}
                            className={`kn-btn kn-btn--primary ${!localStorage.getItem(`rb_step_${step}_artifact`) ? 'opacity-50 pointer-events-none' : ''}`}
                        >
                            Next
                        </Link>
                    )}
                    {step === 8 && (
                        <Link
                            to="/rb/proof"
                            className={`kn-btn kn-btn--primary ${!localStorage.getItem(`rb_step_8_artifact`) ? 'opacity-50 pointer-events-none' : ''}`}
                        >
                            Finish
                        </Link>
                    )}
                </div>
            </footer>
        </div>
    );
}

function getStepName(step: number): string {
    const names = [
        '',
        'problem',
        'market',
        'architecture',
        'hld',
        'lld',
        'build',
        'test',
        'ship'
    ];
    return names[step] || '';
}
