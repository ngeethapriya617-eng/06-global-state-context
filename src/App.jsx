import Header from './Components/Header';
import Footer from './Components/Footer';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <Header />
      
      <main style={{ padding: '50px 0', textAlign: 'center' }}>
        <h2>Global State in Action</h2>
        <p>The Header changes the state, and the Footer reads it, without any props being passed between them.</p>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;