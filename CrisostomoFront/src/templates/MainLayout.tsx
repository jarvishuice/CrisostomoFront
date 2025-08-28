import { Outlet } from "react-router-dom";
import logo from "../assets/logo.png"

function MainLayout() {
    return ( <div className="page-container">
 <header className="header">
            <div className="header-logo">
                <a href="#">
                    <img src={logo} alt="Logo de Crisóstomo" className="logo-image"/>
                    <span className="logo-text">Crisóstomo</span>
                </a>
            </div>
            <div className="header-search">
                <input type="text" placeholder="Buscar..."/>
                <i className="fa-solid fa-search"></i>
            </div>
            <nav className="header-nav">
                <a href="#"><i className="fa-solid fa-user"></i> Administrador</a>
                <a href="#"><i className="fa-solid fa-cog"></i> Configurar</a>
            </nav>
        </header>
           <main className="main-content-wrapper">
    <aside className="sidebar">
                <nav className="sidebar-nav">
                    <ul>
                        <li><a href="#" className="nav-item nav-item-active"><i className="fa-solid fa-home"></i> Dashboard</a></li>
                        <li><a href="#" className="nav-item"><i className="fa-solid fa-plus-circle"></i> Nuevo Ítem</a></li>
                        <li><a href="#" className="nav-item"><i className="fa-solid fa-project-diagram"></i> Mis Proyectos</a></li>
                        <li><a href="#" className="nav-item"><i className="fa-solid fa-list-ul"></i> Historial de Builds</a></li>
                        <li><a href="#" className="nav-item"><i className="fa-solid fa-users"></i> Gestionar Usuarios</a></li>
                        <li><a href="#" className="nav-item"><i className="fa-solid fa-tools"></i> Gestionar Herramientas</a></li>
                        <li><a href="#" className="nav-item"><i className="fa-solid fa-question-circle"></i> Ayuda</a></li>
                    </ul>
                </nav>
            </aside>

            <div className="content">

                <Outlet/>
            </div>
           </main>


    </div>)
}
export default MainLayout;