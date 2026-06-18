import { User } from '../Models/user.js'
import bcrypt from 'bcrypt'

export const signup = async (req, res) => {
  try {
    console.log('signup handler start', { body: req.body })
    const { email, password, fullName } = req.body
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered.',
      })
    }
    const user = await User.create({
      email,
      password,
      fullName,
    })
    console.log('signup created user', { id: user._id, email: user.email })
    res.status(201).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    const passwordMatches = await bcrypt.compare(password, user.password)
    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

export const changePassword = async (req, res) => {
  try {
    console.log('changePassword handler start', { body: req.body })
    const { email, currentPassword, newPassword } = req.body

    if (!email || !currentPassword || !newPassword) {
      console.log('changePassword failed: missing fields')
      return res.status(400).json({
        success: false,
        message: 'Email, current password, and new password are required.',
      })
    }

    if (typeof email !== 'string' || typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Email and passwords must be strings.',
      })
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 8 characters long.',
      })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      })
    }

    const passwordMatches = await bcrypt.compare(currentPassword, user.password)
    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect.',
      })
    }

    user.password = newPassword
    await user.save()
    console.log('changePassword successful', { email: user.email })

    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    })
  } catch (error) {
    console.error('changePassword handler error', error)
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
