import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './Authentication/Context';
import RoutesConfig from './Authentication/Router';

const App = () => (
    <Router>
        <AuthProvider>
            <RoutesConfig />
        </AuthProvider>
    </Router>
)

export default App;


