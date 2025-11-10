import { createStore, applyMiddleware, combineReducers } from 'redux';
import createSagaMiddleware from 'redux-saga';
import doctorsReducer from './reducers/doctors';
import appointmentsReducer from './reducers/appointments';
import rootSaga from './rootSaga';

const rootReducer = combineReducers({
  doctors: doctorsReducer,
  appointments: appointmentsReducer,
});

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  rootReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

export default store;
