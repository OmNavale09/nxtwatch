import './index.css'

import Cookies from 'js-cookie'
import {Component} from 'react'
import {Redirect} from 'react-router-dom'

class LoginForm extends Component {
  state = {
    username: 'praneetha',
    password: 'praneetha@2021',
    showPass: false,
    error: false,
    errorMsg: '',
  }

  changeUser = event => {
    this.setState({username: event.target.value})
  }

  changePass = event => {
    this.setState({password: event.target.value})
  }

  changeShow = () => {
    this.setState(prev => ({showPass: !prev.showPass}))
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const obj = {username, password}
    const option = {
      method: 'POST',
      body: JSON.stringify(obj),
    }

    const response = await fetch('https://apis.ccbp.in/login', option)
    const data = await response.json()

    if (response.ok) {
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 20})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({error: true, errorMsg: data.error_msg})
    }
  }

  renderUserField = () => {
    const {username} = this.state
    return (
      <>
        <label className="log-label" htmlFor="user">
          USERNAME
        </label>
        <input
          type="text"
          id="user"
          placeholder="Username"
          className="log-input"
          onChange={this.changeUser}
          value={username}
        />
      </>
    )
  }

  renderPassField = () => {
    const {showPass, password} = this.state
    return (
      <>
        <label className="log-label" htmlFor="pass">
          PASSWORD
        </label>
        <input
          type={showPass ? 'text' : 'password'}
          id="pass"
          placeholder="Password"
          className="log-input"
          onChange={this.changePass}
          value={password}
        />
      </>
    )
  }

  renderShowField = () => (
    <div className="show-pass">
      <input type="checkbox" id="check" onClick={this.changeShow} />
      <label htmlFor="check">Show Password</label>
    </div>
  )

  render() {
    const {error, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="log-container">
        <div className="login">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
            className="logo"
          />
          <form className="log-form" onSubmit={this.submitForm}>
            {this.renderUserField()}
            {this.renderPassField()}
            {this.renderShowField()}
            <button type="submit" className="log-button">
              Login
            </button>
            {error && <p className="error-msg">{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}

export default LoginForm
