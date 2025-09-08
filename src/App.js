import logo from './logo.svg';
import './App.css';
import { createStore, applyMiddleware} from 'redux'
import rootReducer from './rootReducer';
import { Provider } from 'react-redux';
import { Cake } from './component/Cake';
import { IceCream } from './component/IceCream'
import { createLogger} from 'redux-logger';
import { Button} from './component/Button'
import ParentComponent from './component/ParentComponent';
import { Notification } from './component/Notification';

function App() {
  const logger = createLogger();
  const middleWare = applyMiddleware(logger)
  const store = createStore(rootReducer, middleWare);
  const getdata =( data) =>{
    console.log(data)
  }
  return (
    
    <div className="App">
      <Provider store={store}>
        <Notification/>
        {/* <Cake/>
        <IceCream/>
        <Button onSubmit ={getdata } type="name" /> */}
        <ParentComponent/>
      </Provider>

      
    </div>
  );
}

export default App;
