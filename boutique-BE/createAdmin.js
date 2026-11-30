
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
require('dotenv').config()

const User = require('./models/userModel')

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const email = 'admin@luna.com'
    const password = 'LunaAdmin@123'

    const hashedPassword = await bcrypt.hash(password, 10)

    const admin = await User.findOneAndUpdate(
      { email },
      {
        name: 'LUNA Admin',
        email,
        phone: '9999999999',
        password: hashedPassword,
        role: 'admin',
      },
      {
        upsert: true,
        returnDocument: 'after',
        runValidators: true,
      }
    )

    console.log('Admin account created successfully!')
    console.log('Admin Email:', admin.email)
    console.log('Admin Role:', admin.role)
  } catch (error) {
    console.log('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

createAdmin()
