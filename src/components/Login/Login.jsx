import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import *  as zod from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { FadeLoader } from 'react-spinners'
import { useNavigate } from 'react-router-dom'
import { authContext } from '../Context/AuthContext'





const loginSchema = zod.object({

  email: zod.email('Email is not in format'),
  password: zod.string().nonempty('password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    , 'Password must contain uppercase, lowercase, number and special character')

})


export default function Login() {
  const [isSuccessResponse, setisSuccessResponse] = useState(false)
  const [errorMessage, seterrorMessage] = useState(null)
  const [isLoading, setisLoading] = useState(false)
  const navigate = useNavigate()
  const { setAuthUserToken } = useContext(authContext)

  const { handleSubmit, register, formState } = useForm({

    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onSubmit',
    resolver: zodResolver(loginSchema)
  }
  )


  function myHandleSubmit(values) {

    console.log('submitting', values)
    setisLoading(true)

    axios.post(`https://route-posts.routemisr.com/users/signin`, values)
      .then(function (res) {
        console.log('res', res.data.data)
        setAuthUserToken(res.data.data.token)
        localStorage.setItem('tkn', res.data.data.token)
        setisSuccessResponse(true)

        setTimeout(() => {
          setisSuccessResponse(false)
          navigate('/home')
        }, 2000)

      }).catch(function (error) {
        seterrorMessage(error.response.data.error)
        setTimeout(() => {
          seterrorMessage(null)
        }, 2000)

      }).finally(() => {
        setisLoading(false)
      })
  }



  return (
    <>

      <h1 className=' text-center pt-4 text-6xl text-white animate-pulse font-bold'>Login again</h1>

      {isSuccessResponse && <div className='bg-green-500 mt-6 w-3/4 mx-auto text-white  text-center'><p>Welcome back</p></div>}
      {errorMessage && <div className='bg-red-500 mt-6 w-3/4 mx-auto  text-white text-center'>{errorMessage}</div>}


      <form onSubmit={handleSubmit(myHandleSubmit)} className='w-3/4 mx-auto mt-8'>

        <div className='mt-4'>
          <label className=' form-label font-medium' htmlFor="email">email</label>
          <input id='email' {...register('email')} type="email" className=' form-control w-full border-2 border-amber-50 rounded-lg p-1.5'
            placeholder='please enter your email' />
          {formState.errors.email && <p className='text-red-800'>{formState.errors.email?.message}</p>}
        </div>

        <div className='mt-4'>
          <label className=' form-label font-medium' htmlFor="password">password</label>
          <input id='password' {...register('password')} type="password" className=' form-control w-full border-2 border-amber-50 rounded-lg p-1.5'
            placeholder='please enter your password' />
          {formState.errors.password && <p className='text-red-800'>{formState.errors.password?.message}</p>}
        </div>

        <button type='submit' disabled={isLoading} className='border mt-5 border-blue-600 px-10 py-5 cursor-pointer
     hover:border-transparent hover:bg-blue-600 duration-300 rounded-2xl hover:text-white text-2xl '>
          {isLoading ? <FadeLoader /> : 'Login'}
        </button>


      </form>


    </>
  )
}
