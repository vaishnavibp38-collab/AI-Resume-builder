import React from 'react';
import { Outlet } from 'react-router-dom';

export default function Layout() {
    return (
        <div className="layout">
            <nav>Navbar Placeholder</nav>
            <main>
                <Outlet />
            </main>
        </div>
    );
}
