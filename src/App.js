import { Provider } from 'react-redux';
import './App.css';
import MainContainer from './component/MainContainer';
import appStore from './utils/Redux/appStore';

function App() {
  return (
     <Provider store={appStore}>
    <div className="App">
     <MainContainer/>
     
    </div>
    </Provider>
  );
}

export default App;
