'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import Image from 'next/image'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { motion } from 'framer-motion'

export function RegisterForm() {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    agreeTerms: false,
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Register data:', formData)
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5, ease: 'easeOut' },
    }),
  }

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* Left side - Image */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="hidden lg:flex w-1/2 bg-gray-100 items-center justify-center p-6"
      >
        <div className="w-full h-full rounded-2xl overflow-hidden relative">
          <Image
            src="/images/Register.jpg"
            alt="Register illustration"
            width={800}
            height={800}
            className="w-full h-full object-cover rounded-2xl"
          />
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-xl font-bold">Lorem Ipsum is simply</h2>
            <p className="text-sm">Lorem Ipsum is simply</p>
          </div>
        </div>
      </motion.div>

      {/* Right side - Form */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex w-full lg:w-1/2 items-center justify-center px-8 animate-gradient"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg"
        >
          <div className="text-center">
            <h1 className="text-lg font-medium text-gray-900">
              Chào mừng bạn đến với Tara Academy
            </h1>
            <div className="flex justify-center mt-4 rounded-full bg-green-200 overflow-hidden w-fit mx-auto">
              <Link
                href="/login"
                className="px-6 py-2 text-green-800 font-medium"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-2 bg-green-600 text-white font-medium rounded-full"
              >
                Register
              </Link>
            </div>
            <p className="mt-4 text-gray-600 text-sm">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={1}
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter your Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="rounded-full"
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User name
                </label>
                <Input
                  type="text"
                  placeholder="Enter your User name"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  required
                  className="rounded-full"
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={3}
                className="relative"
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your Password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                  className="rounded-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-gray-500"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex items-center"
            >
              <input
                type="checkbox"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                checked={formData.agreeTerms}
                onChange={(e) =>
                  setFormData({ ...formData, agreeTerms: e.target.checked })
                }
                required
              />
              <span className="ml-2 text-sm text-gray-600">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
              whileHover={{ scale: 1.05 }}
              whileTap={{ x: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } }}
            >
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full py-3"
              >
                Register
              </Button>
            </motion.div>
          </form>
        </motion.div>
      </motion.div>
    </div>
  )
}
