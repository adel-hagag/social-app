import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import *  as zod from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { FadeLoader } from 'react-spinners'
import { useNavigate } from 'react-router-dom'





const registerSchema = zod.object({
  name: zod.string().nonempty('username is required').min(3, 'username must be at least 3 characters').max(15, 'username must be at most 15 characters'),
  email: zod.email('Email is not in format'),
  password: zod.string().nonempty('password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    , 'Password must contain uppercase, lowercase, number and special character'
  ),
  rePassword: zod.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    , 'Password must contain uppercase, lowercase, number and special character'
  ),
  dateOfBirth: zod.coerce.date('Invalid date').refine(function (fieldValue) {
    return new Date().getFullYear() - fieldValue.getFullYear() >= 18;
  }, 'Age must be at least 18..').transform(date => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`),
  gender: zod.enum(['male', 'female'], { error: 'Gender is required' })
}).refine(function (object) {
  return object.password === object.rePassword
}, {
  path: ['rePassword'], error: 'passwords are inmatch'
})


export default function Register() {
  const [isSuccessResponse, setisSuccessResponse] = useState(false)
  const [errorMessage, seterrorMessage] = useState(null)
  const [isLoading, setisLoading] = useState(false)
  const navigate = useNavigate()

  const { handleSubmit, register, formState } = useForm({

    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      dateOfBirth: '',
      gender: '',
    },
    mode: 'onSubmit',
    resolver: zodResolver(registerSchema)
  }
  )


  function myHandleSubmit(values) {

    console.log('submitting', values)
    setisLoading(true)

    axios.post(`https://route-posts.routemisr.com/users/signup`, values)
      .then(function (res) {
        console.log('res', res.data)
        setisSuccessResponse(true)

        setTimeout(() => {
          setisSuccessResponse(false)
          navigate('/login')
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

      <h1 className=' text-center pt-4 text-6xl text-white animate-pulse font-bold'>Register Now</h1>

      {isSuccessResponse && <div className='bg-green-500 mt-6 w-3/4 mx-auto text-white  text-center'><p>congratulation</p></div>}
      {errorMessage && <div className='bg-red-500 mt-6 w-3/4 mx-auto  text-white text-center'>{errorMessage}</div>}


      <form onSubmit={handleSubmit(myHandleSubmit)} className='w-3/4 mx-auto mt-8'>

        <div className='mt-3'>
          <label className=' form-label font-medium' htmlFor="username">username</label>
          <input id='username'{...register('name')} type="text" className=' form-control w-full border-2 border-amber-50 rounded-lg p-1.5'
            placeholder='please enter your username' />
          {formState.errors.name && <p className='text-red-800'>{formState.errors.name?.message}</p>}
        </div>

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

        <div className='mt-4'>
          <label className=' form-label font-medium' htmlFor="rePassword">password confirmation</label>
          <input id='rePassword' {...register('rePassword')} type="password" className=' form-control w-full border-2 border-amber-50 rounded-lg p-1.5'
            placeholder='please confirm your password' />
          {formState.errors.rePassword && <p className='text-red-800'>{formState.errors.rePassword?.message}</p>}
        </div>

        <div className='mt-4'>
          <label className=' form-label font-medium' htmlFor="date">date of Birth</label>
          <input id='date' {...register('dateOfBirth')} type="date" className=' form-control w-full border-2 border-amber-50 rounded-lg p-1.5' />
          {formState.errors.dateOfBirth && <p className='text-red-800'>{formState.errors.dateOfBirth?.message}</p>}
        </div>

        <div className='mt-4 flex items-center'>
          <label className=' form-label font-medium' htmlFor="male">Male:</label>
          <input id='male' {...register('gender')} name='gender' value='male' type="radio" className='ml-1' />
        </div>

        <div className='mt-4 flex items-center'>
          <label className=' form-label font-medium' htmlFor="Female">Female:</label>
          <input id='Female' {...register('gender')} name='gender' value='female' type="radio" className='ml-1' />
          {formState.errors.gender && <p className='text-red-800'>{formState.errors.gender.message}</p>}
        </div>


        <button type='submit' disabled={isLoading} className='border mt-5 border-blue-600 px-10 py-5 cursor-pointer
     hover:border-transparent hover:bg-blue-600 duration-300 rounded-2xl hover:text-white text-2xl '>
          {isLoading ? <FadeLoader /> : 'Register'}
        </button>




































































      </form>





























    </>
  )
}
