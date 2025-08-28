import Logo from "../assets/logo.png"

function LoginPage(){
     return(<center><div className="login-container">
        <header className="login-header">
            <img src={Logo} alt="Logo de Crisóstomo" className="login-logo"/>
            <h1 className="login-title">Crisóstomo </h1>
            <p className="login-subtitle">Inicia sesión para acceder a tu cuenta</p>
        </header>
        
        <form className="login-form">
            <div className="form-group">
                <label htmlFor="username">Nombre de usuario</label>
                <input type="text" id="username" name="username" placeholder="Ingresa tu nombre de usuario" required/>
            </div>
            <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <input type="password" id="password" name="password" placeholder="Ingresa tu contraseña" required/>
            </div>
            <div className="form-actions">
                <button type="submit" className="login-button">Iniciar Sesión</button>
                <a href="#" className="forgot-password">¿Olvidaste tu contraseña?</a>
            </div>
        </form>

        <footer className="login-footer">
            <p>&copy; 2025 Crisóstomo. Todos los derechos reservados.</p>
        </footer>
    </div></center>)
}
export default LoginPage;