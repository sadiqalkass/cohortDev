import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CSpinner,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilEnvelopeClosed, cilFace, cilLockLocked, cilUser, cilUserX } from '@coreui/icons'
import { whLogo } from '../../../assets/assets'
import { useApp } from '../../../context/AppContext'
import { toast } from 'react-toastify'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    username: '',
  })
  const [state, setState] = useState('login')
  const { login, register } = useApp()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      if (state == 'login') {
        const { email, password } = formData
        if (!email || !password) {
           toast.error("Please fill all the field ")
          return
        }
        await login(email, password)
        navigate('/')
      } else {
        const { email, password, name, username } = formData
        if (!email || !password || !name || !username) {
          toast.error("Please fill all the field ")
          return
        }
        await register(name, username, email, password)
        toast.success("Account created successfully. Please login.")
        setState('login')
        setFormData({
          email: '',
          password: '',
          name: '',
          username: '',
        })
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center ">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody className="justify-content-center d-flex flex-column">
                  <CForm onSubmit={handleSubmit}>
                    <h1>{state === 'login' ? 'Login' : 'Register'}</h1>
                    <p className="text-body-secondary">
                      {state === 'login' ? 'Sign in to your' : 'Regiter an'} account
                    </p>
                    {state === 'signup' && (
                      <>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilUser} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Name"
                            autoComplete="name"
                            onChange={handleChange}
                            value={formData.name}
                            name="name"
                          />
                        </CInputGroup>
                        <CInputGroup className="mb-3">
                          <CInputGroupText>
                            <CIcon icon={cilFace} />
                          </CInputGroupText>
                          <CFormInput
                            placeholder="Username"
                            autoComplete="username"
                            onChange={handleChange}
                            value={formData.username}
                            name="username"
                            type='text'
                          />
                        </CInputGroup>
                      </>
                    )}
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilEnvelopeClosed} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Email"
                        autoComplete="email"
                        type="email"
                        onChange={handleChange}
                        value={formData.email}
                        name="email"
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        onChange={handleChange}
                        name="password"
                        value={formData.password}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={6}>
                        <CButton color="primary" className="px-4" type="submit" disabled={loading}>
                          {loading ? <CSpinner color='light'/> : (state == 'login' ? 'Login' : 'Create Account')}
                        </CButton>
                      </CCol>
                      {state === 'login' && (
                        <CCol xs={6} className="text-right">
                          <CButton color="link" className="px-0">
                            Forgot password?
                          </CButton>
                        </CCol>
                      )}
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="">
                  <div>
                    <img src={whLogo} alt="" width={300} />
                    <p>
                      CohortDev is an open-source collaboration tool designed for hackathon teams
                      and developer squads. It provides a simple, lightweight way to chat, share
                      code snippets, and manage projects all in one place.
                    </p>
                    <CButton
                      color="primary"
                      className="mt-3"
                      active
                      tabIndex={-1}
                      onClick={() => setState(state === 'login' ? 'signup' : 'login')}
                    >
                      { state !== 'login' ? 'Log in to your Account' : 'Register Now!'}
                      
                    </CButton>
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
