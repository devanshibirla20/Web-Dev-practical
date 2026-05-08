import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LiveForm from './components/LiveForm';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <div className="app">
      <section className="section">
        <h1>Live Input Update</h1>
        <p className="desc">Type in the form and see the value appear instantly.</p>
        <LiveForm />
      </section>

      <section className="section">
        <h1>React Routing</h1>
        <p className="desc">Use the navigation links to switch pages without reloading.</p>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </section>
    </div>
  );
}

export default App;


