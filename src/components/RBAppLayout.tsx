import { Link, Outlet, useLocation } from 'react-router-dom';

export default function RBAppLayout() {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="kn-page">
            <header className="kn-topbar">
                <div className="kn-topbar__left font-bold text-lg">AI Resume Builder</div>
                <nav className="flex gap-8">
                    <Link
                        to="/builder"
                        className={`text-sm font-medium transition-colors hover:text-accent ${isActive('/builder') ? 'text-accent' : 'text-gray-500'}`}
                    >
                        Builder
                    </Link>
                    <Link
                        to="/preview"
                        className={`text-sm font-medium transition-colors hover:text-accent ${isActive('/preview') ? 'text-accent' : 'text-gray-500'}`}
                    >
                        Preview
                    </Link>
                    <Link
                        to="/proof"
                        className={`text-sm font-medium transition-colors hover:text-accent ${isActive('/proof') ? 'text-accent' : 'text-gray-500'}`}
                    >
                        Proof
                    </Link>
                </nav>
                <div className="kn-topbar__right">
                    <span className="kn-badge kn-badge--primary">Beta</span>
                </div>
            </header>

            <main className="flex-1 bg-white overflow-auto">
                <Outlet />
            </main>
        </div>
    );
}
