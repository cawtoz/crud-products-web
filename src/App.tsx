import { ProductTableCrud } from './components/product/ProductTableCrud';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-content">
          <h1 className="app-title">
            Farmacia
          </h1>
          <p className="app-subtitle">Sistema de gestión de productos farmacéuticos</p>
        </div>
      </header>
      <main className="app-main">
        <ProductTableCrud />
      </main>
    </div>
  );
}

export default App;
