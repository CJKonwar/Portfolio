import { NavLink } from "react-router-dom";

export const Navbar = () => {
    return (
        <nav style={{ padding: '20px', backgroundColor: '#333', color: 'white' }}>
            <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
                <li>
                    <NavLink to="/" style={{ color: 'white', textDecoration: 'none' }}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about" style={{ color: 'white', textDecoration: 'none' }}>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/projects" style={{ color: 'white', textDecoration: 'none' }}>
                        Projects
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/resume" style={{ color: 'white', textDecoration: 'none' }}>
                        Resume
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};
