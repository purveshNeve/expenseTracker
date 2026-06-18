export const validateSignup = (req, res, next) => {
  console.log('validateSignup start', { body: req.body })
  const { email, password, fullName } = req.body

  if (!email || !password || !fullName) {
    console.log('validateSignup failed: missing fields')
    return res.status(400).json({
      success: false,
      message: 'Email, password, and full name are required.',
    })
  }

  if (typeof email !== 'string' || typeof password !== 'string' || typeof fullName !== 'string') {
    console.log('validateSignup failed: invalid types', { emailType: typeof email, passwordType: typeof password, fullNameType: typeof fullName })
    return res.status(400).json({
      success: false,
      message: 'Email, password, and full name must be strings.',
    })
  }

  if (password.length < 8) {
    console.log('validateSignup failed: password too short', { passwordLength: password.length })
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 8 characters long.',
    })
  }

  console.log('validateSignup success')
  next()
}

export const validateLogin = (req, res, next) => {
  console.log('validateLogin start', { body: req.body })
  const { email, password } = req.body

  if (!email || !password) {
    console.log('validateLogin failed: missing fields')
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.',
    })
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    console.log('validateLogin failed: invalid types', { emailType: typeof email, passwordType: typeof password })
    return res.status(400).json({
      success: false,
      message: 'Email and password must be strings.',
    })
  }

  console.log('validateLogin success')
  next()
}

export const validatePasswordChange = (req, res, next) => {
  console.log('validatePasswordChange start', { body: req.body })
  const { email, currentPassword, newPassword } = req.body

  if (!email || !currentPassword || !newPassword) {
    console.log('validatePasswordChange failed: missing fields')
    return res.status(400).json({
      success: false,
      message: 'Email, current password, and new password are required.',
    })
  }

  if (typeof email !== 'string' || typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
    console.log('validatePasswordChange failed: invalid types', { emailType: typeof email, currentPasswordType: typeof currentPassword, newPasswordType: typeof newPassword })
    return res.status(400).json({
      success: false,
      message: 'Email and passwords must be strings.',
    })
  }

  if (newPassword.length < 8) {
    console.log('validatePasswordChange failed: password too short', { newPasswordLength: newPassword.length })
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 8 characters long.',
    })
  }

  console.log('validatePasswordChange success')
  next()
}
