import { BrowserRouter as Router } from 'react-router-dom';
import AppContent from './content/AppContent';


function App() {
  return (
    <div className='text-black'>
    <Router>
      <AppContent />
    </Router>
    </div>
  );
}

export default App;
