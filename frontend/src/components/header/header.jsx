import "./header.css";

function Header() {
  return (
    <header className="header">

      <div className="header-left">
        <h1>
          Industrial Control
        </h1>
      </div>


      <div className="header-right">

        <div className="system-status">
          <span className="status-dot"></span>
          Sistema Online
        </div>


        <div className="user-info">

          <div className="user-avatar">
            AD
          </div>

          <div>
            <strong>
              Administrador
            </strong>

            <p>
              Painel de Controle
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Header;