import './App.css'

import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'

import ColorContext from './context/ColorContext'
import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SpecificVideo from './components/SpecificVideo'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import Save from './components/Save'

// Replace your code here
class App extends Component {
  state = {isDark: false, list: []}

  changeColor = () => {
    this.setState(prev => ({isDark: !prev.isDark}))
  }

  addItem = obj => {
    this.setState(prev => ({list: [...prev.list, obj]}))
  }

  render() {
    const {isDark, list} = this.state

    return (
      <ColorContext.Provider
        value={{
          list,
          isDark,
          changeColor: this.changeColor,
          addItem: this.addItem,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={Save} />
          <ProtectedRoute exact path="/videos/:id" component={SpecificVideo} />
          <Route component={NotFound} />
        </Switch>
      </ColorContext.Provider>
    )
  }
}

export default App
